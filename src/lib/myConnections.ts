import { App, Modal, Plugin, PluginManifest, Vault } from "obsidian";

export class MyConnectionsPlugin extends Plugin {
	constructor(app: App, pluginManifest: PluginManifest) {
		super(app, pluginManifest);
	}
	// init

	async onload() {
		this.addCommand({
			id: "open-myconnections-modal",
			name: "Create contacts folder 2",
			callback: () => {
				const test = new Vault();
				const ggg = new SampleModal(this.app);
				console.log("dasdsa");

				const activeFile = this.app.vault.adapter.getResourcePath("");
				ggg.setCC(JSON.stringify(activeFile));
				ggg.open();

				if (activeFile) {
					test.createFolder(activeFile + "/testig");
				}
			},
		});
	}

	async createContactsFolder() {}

	async getContactsFolderLocation() {}

	async getContactsFolderTemplate() {}
}

class SampleModal extends Modal {
	constructor(app: App) {
		super(app);
	}

	content = "nothing";

	setCC(t: string) {
		this.content = t;
	}

	onOpen() {
		const { contentEl } = this;
		contentEl.setText(this.content);
	}

	onClose() {
		const { contentEl } = this;
		this.content = "";
		contentEl.empty();
	}
}
