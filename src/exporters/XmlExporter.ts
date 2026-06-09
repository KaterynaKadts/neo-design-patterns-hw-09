import * as fs from 'fs';
import { DataExporter } from './DataExporter';

export class XmlExporter extends DataExporter {
  protected render(): void {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<users>\n';
    this.transformedData.forEach(u => {
      xml += `  <user>\n    <id>${u.id}</id>\n    <name>${u.name}</name>\n    <email>${u.email}</email>\n    <phone>${u.phone}</phone>\n  </user>\n`;
    });
    xml += '</users>';
    this.result = xml;
  }

  protected override afterRender(): void {
    this.result += `\n`;
  }

  protected save(): void {
    this.ensureDirectoryExists();
    fs.writeFileSync('./dist/users.xml', this.result, 'utf-8');
  }
}