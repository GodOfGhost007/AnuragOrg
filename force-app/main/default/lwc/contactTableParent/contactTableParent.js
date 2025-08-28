import { LightningElement } from 'lwc';

export default class ContactTableParent extends LightningElement {
    contacts = [];

    get hasContacts() {
        return this.contacts.length > 0;
    }
    handleChildClick(event) {
        const child = event.currentTarget;
        this.contacts = child.contactList || [];
    }
}
