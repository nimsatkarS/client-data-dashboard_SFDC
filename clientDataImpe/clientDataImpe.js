import { LightningElement, track, wire } from 'lwc';
import createClientData from '@salesforce/apex/insertClientData.createClientData';
import getAllClient from '@salesforce/apex/insertClientData.getClientProfile'
import LightningToast from 'lightning/toast';

// Import both HTML templates
import firstTemplate from './clientDataImpe.html';
import secondTemplate from './clientDataImpeSecond.html';

export default class ClientDataImpe extends LightningElement {
    //Control multi-page rendering
    @track showPageTwo = false;

    //User input fields
    @track fname = '';
    @track mname = '';
    @track lname = '';
    @track email = '';
    @track phone = '';

    //Handle Input Field Changes

    handleFnameChange(event) {
        this.fname = event.target.value;
    }

    handleMnameChange(event) {
        this.mname = event.target.value;
    }

    handleLnameChange(event) {
        this.lname = event.target.value;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }

    handlePhoneChange(event) {
        this.phone = event.target.value;
    }

    //Data holders
    @track clientRecord;
    @track clients = [];
    @track isInserted = false;  

    //DataTable column configuration
    columns = [
        {label: 'ID', fieldName:'Id'},
        // {label: 'Client', fieldName:'Client'},
        { label: 'First Name', fieldName: 'firstName' },
        { label: 'Middle Name', fieldName: 'middleName' },
        { label: 'Last Name', fieldName: 'lastName' },
        { label: 'Email', fieldName: 'email' },
        { label: 'Phone', fieldName: 'phone' },
        { label: 'Total Addresses', fieldName: 'totalAddresses', type: 'number'}
    ];

      @wire(getAllClient)
        wireContact({data, error}){
            if(data){
                this.clients = data;
                console.log('Fetch Data'+JSON.stringify(this.clients));
            } else if (error) {
                console.log('Error',error);
            }
        }

    //multi pge Template Renderer
    render() {
        return this.showPageTwo ? secondTemplate : firstTemplate;
    }

    handleNavigateSecond() {
        this.showPageTwo = true;
    }

    handleBack() {
        this.showPageTwo = false;
    }

    // 🚀 Imperative Apex Call using Async/Await Create New Client 
    async handleCreateAcc() {
        try {
            // Call Apex
            const result = await createClientData({firstName: this.fname, middleName: this.mname, lastName: this.lname,email: this.email,phone: this.phone});
            console.log('Client Created Successfully:', JSON.stringify(result));

            // Store inserted record
            this.clientRecord = result;
            this.isInserted = true;

            // Add to datatable list (push newly inserted record)
            this.clients = [...this.clients, result];

            // Show success toast
            this.showNotification('Success!', 'Client Created Successfully!', 'success');
        } catch (error) {
            console.error('Error creating client:', error);
            this.showNotification('Error!', 'Error inserting record', 'error');
        }
    }

    //Toast Notification Handler
    async showNotification(labelNotif, messageNotif, variantNotif) {
        await LightningToast.show(
            {
                label: labelNotif,
                message: messageNotif,
                variant: variantNotif,
                mode: 'dismissible'
            },
            this
        );
    }

    // another dataTable with  total count
    // column =[
    //     {label : 'Client Name', fieldName : 'First_Name__c'},
    //     {label : 'Total AddCount', fieldName : 'addressCount'}
    // ];

    // clients = [];
    // error;

    // @wire(cliWithAdd)
    // detailAddClient(data,error){
    //     if(data){
    //         this.clients = data;
    //     }
    //     if(error){
    //         this.error = error;
    //         console.log('Error fetching data', error);
    //     }
    // }
}
