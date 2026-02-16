var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => MobileLinkInserterPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var MobileLinkInserterPlugin = class extends import_obsidian.Plugin {
  async onload() {
    this.addCommand({
      id: "insert-markdown-link-modal",
      name: "Insert Markdown Link (Modal)",
      icon: "link",
      editorCallback: (editor) => {
        new InsertLinkModal(this.app, editor).open();
      }
    });
  }
};
var InsertLinkModal = class extends import_obsidian.Modal {
  constructor(app, editor) {
    super(app);
    this.linkText = "";
    this.url = "";
    this.linkTextInput = null;
    this.urlInput = null;
    this.editor = editor;
  }
  async onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("mobile-link-inserter-modal");
    this.modalEl.addClass("mobile-link-inserter-container");
    const selection = this.editor.getSelection();
    if (selection) {
      this.linkText = selection;
    }
    let clipboardText = "";
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        clipboardText = await navigator.clipboard.readText();
      }
    } catch (e) {
    }
    if (clipboardText && this.looksLikeUrl(clipboardText)) {
      this.url = clipboardText.trim();
    }
    new import_obsidian.Setting(contentEl).setName("Link text").setDesc("The display text for the link").addText((text) => {
      text.setPlaceholder("Enter link text").setValue(this.linkText).onChange((value) => {
        this.linkText = value;
      });
      this.linkTextInput = text.inputEl;
      text.inputEl.addEventListener("paste", (e) => {
        setTimeout(() => {
          var _a;
          const pastedValue = ((_a = this.linkTextInput) == null ? void 0 : _a.value) || "";
          if (this.looksLikeUrl(pastedValue) && !this.url && this.urlInput) {
            this.url = pastedValue.trim();
            this.urlInput.value = this.url;
            this.linkText = "";
            if (this.linkTextInput) {
              this.linkTextInput.value = "";
            }
            this.urlInput.focus();
          }
        }, 0);
      });
    });
    new import_obsidian.Setting(contentEl).setName("URL").setDesc("The destination URL").addText((text) => {
      text.setPlaceholder("https://example.com").setValue(this.url).onChange((value) => {
        this.url = value;
      });
      this.urlInput = text.inputEl;
    });
    const buttonContainer = contentEl.createDiv({ cls: "modal-button-container" });
    const cancelBtn = buttonContainer.createEl("button", { text: "Cancel" });
    cancelBtn.addEventListener("click", () => this.close());
    const insertBtn = buttonContainer.createEl("button", {
      text: "Insert",
      cls: "mod-cta"
    });
    insertBtn.addEventListener("click", () => this.insertLink());
    setTimeout(() => {
      if (!this.linkText && this.linkTextInput) {
        this.linkTextInput.focus();
      } else if (this.urlInput) {
        this.urlInput.focus();
      }
    }, 50);
  }
  looksLikeUrl(text) {
    const trimmed = text.trim();
    if (/^https?:\/\//i.test(trimmed)) {
      return true;
    }
    if (/^(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/|$)/i.test(trimmed)) {
      return true;
    }
    return false;
  }
  normalizeUrl(url) {
    let normalized = url.trim();
    if (!/^https?:\/\//i.test(normalized) && this.looksLikeUrl(normalized)) {
      normalized = "https://" + normalized;
    }
    normalized = normalized.replace(/\)/g, "%29");
    return normalized;
  }
  insertLink() {
    const normalizedUrl = this.normalizeUrl(this.url);
    const finalLinkText = this.linkText.trim() || normalizedUrl;
    const markdown = `[${finalLinkText}](${normalizedUrl})`;
    const selection = this.editor.getSelection();
    if (selection) {
      this.editor.replaceSelection(markdown);
    } else {
      const cursor = this.editor.getCursor();
      this.editor.replaceRange(markdown, cursor);
    }
    this.close();
  }
  onClose() {
    const { contentEl } = this;
    contentEl.empty();
  }
};
