const { AbstractModule } = require('adapt-authoring-core');

class FormsModule extends AbstractModule {
  /** @override */
  async init() {
    const ui = await this.app.waitForModule('ui');
    ui.addUiPlugin(`${this.rootDir}/ui-plugin`);
  }
}

module.exports = FormsModule;