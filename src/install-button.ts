import type { FlashState } from "./const";
import type { EwtInstallDialog } from "./install-dialog";
import { connect } from "./connect";
import { corsProxyFetch } from "./util/cors-proxy";

// Expose corsProxyFetch globally for external scripts
(window as any).espWebToolsCorsProxyFetch = corsProxyFetch;

export class InstallButton extends HTMLElement {
  public static isSupported = "serial" in navigator || "usb" in navigator;

  public static isAllowed = window.isSecureContext;

  public static observedAttributes = ["baud-rate"];

  private static style = `
  button {
    position: relative;
    cursor: pointer;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.01em;
    padding: 10px 24px;
    color: var(--esp-tools-button-text-color, #fff);
    background-color: var(--esp-tools-button-color, #0a6cd6);
    border: none;
    border-radius: var(--esp-tools-button-border-radius, 9999px);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(10, 108, 214, 0.25);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  button:hover {
    transform: translateY(-1px);
  }
  button::before {
    content: " ";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    opacity: 0.2;
    border-radius: var(--esp-tools-button-border-radius, 9999px);
  }
  button:hover::before {
    background-color: rgba(255,255,255,.8);
  }
  button:focus {
    outline: none;
  }
  button:focus-visible {
    outline: 2px solid var(--esp-tools-button-color, #0a6cd6);
    outline-offset: 3px;
  }
  button:active::before {
    background-color: grey;
  }
  :host([active]) button {
    opacity: 0.45;
    transform: none;
    box-shadow: none;
    cursor: unset;
    pointer-events: none;
  }
  improv-wifi-launch-button {
    display: block;
    margin-top: 16px;
  }
  .hidden {
    display: none;
  }`;

  public manifest?: string;

  public firmwareFile?: File;

  public eraseFirst?: boolean;

  public hideProgress?: boolean;

  public showLog?: boolean;

  public logConsole?: boolean;

  public baudRate?: number;

  public state?: FlashState;

  public renderRoot?: ShadowRoot;

  public overrides: EwtInstallDialog["overrides"];

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (name === "baud-rate" && newValue !== oldValue) {
      if (!newValue) {
        this.baudRate = undefined;
      } else {
        const parsed = parseInt(newValue, 10);
        this.baudRate = Number.isNaN(parsed) ? undefined : parsed;
      }
    }
  }

  public connectedCallback() {
    if (this.renderRoot) {
      return;
    }

    this.renderRoot = this.attachShadow({ mode: "open" });

    if (!InstallButton.isSupported || !InstallButton.isAllowed) {
      this.toggleAttribute("install-unsupported", true);
      this.renderRoot.innerHTML = !InstallButton.isAllowed
        ? "<slot name='not-allowed'>You can only install ESP devices on HTTPS websites or on the localhost.</slot>"
        : "<slot name='unsupported'>Your browser does not support installing things on ESP devices. Use Mozilla Firefox, Google Chrome or Microsoft Edge (Desktop) or Chrome on Android with USB OTG.</slot>";
      return;
    }

    this.toggleAttribute("install-supported", true);

    const slot = document.createElement("slot");

    slot.addEventListener("click", async (ev) => {
      ev.preventDefault();
      connect(this);
    });

    slot.name = "activate";
    const button = document.createElement("button");
    button.innerText = "Connect";
    slot.append(button);
    if (
      "adoptedStyleSheets" in Document.prototype &&
      "replaceSync" in CSSStyleSheet.prototype
    ) {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(InstallButton.style);
      this.renderRoot.adoptedStyleSheets = [sheet];
    } else {
      const styleSheet = document.createElement("style");
      styleSheet.innerText = InstallButton.style;
      this.renderRoot.append(styleSheet);
    }
    this.renderRoot.append(slot);
  }
}

customElements.define("esp-web-install-button", InstallButton);
