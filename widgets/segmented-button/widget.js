(function () {
    "use strict";

    class SegmentedButton extends HTMLElement {

        constructor() {
            super();

            this.attachShadow({ mode: "open" });

            this._options = ["Actual", "Budget", "Forecast"];
            this._selectedValue = "Actual";

            this.shadowRoot.innerHTML = `
                <style>
                    :host {
                        display: block;
                        width: 100%;
                        height: 100%;
                        font-family: Arial, sans-serif;
                    }

                    .container {
                        display: flex;
                        width: 100%;
                        height: 100%;
                        align-items: center;
                    }

                    .segment {
                        flex: 1;
                        padding: 10px;
                        border: 1px solid #0078d4;
                        background: white;
                        color: #0078d4;
                        cursor: pointer;
                        font-size: 14px;
                    }

                    .segment:first-child {
                        border-radius: 4px 0 0 4px;
                    }

                    .segment:last-child {
                        border-radius: 0 4px 4px 0;
                    }

                    .segment.selected {
                       background: #06d4b1;
                       color: white;
                    }
                </style>

                <div class="container"></div>
            `;
        }

        connectedCallback() {
            this.render();
        }

        onCustomWidgetAfterUpdate(changedProperties) {
            if (changedProperties.options !== undefined) {
                const options = changedProperties.options;

                if (Array.isArray(options)) {
                    this._options = options;
                }
            }

            if (changedProperties.selectedValue !== undefined) {
                this._selectedValue = changedProperties.selectedValue;
            }

            this.render();
        }
                /**
         * Returns the currently selected segment.
         *
         * @returns {string} The selected segment value.
         */
        getSelectedValue() {
            return this._selectedValue;
        }
        render() {
            const container = this.shadowRoot.querySelector(".container");

            container.replaceChildren();

            this._options.forEach(option => {
                const button = document.createElement("button");

                button.type = "button";
                button.className = "segment";
                button.textContent = option;

                if (option === this._selectedValue) {
                    button.classList.add("selected");
                }

                button.addEventListener("click", () => {
                    this._selectedValue = option;

                    this.dispatchEvent(
                        new CustomEvent("propertiesChanged", {
                            detail: {
                                properties: {
                                    selectedValue: option
                                }
                            }
                        })
                    );

                    this.dispatchEvent(new CustomEvent("onSelect"));

                    this.render();
                });

                container.appendChild(button);
            });
        }
    }

    customElements.define("com-csiro-segmented-button-dev", SegmentedButton);

})();
