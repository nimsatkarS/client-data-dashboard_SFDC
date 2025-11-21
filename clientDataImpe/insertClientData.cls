public with sharing class insertClientData {
    
// Insert a new Client Record 
    @AuraEnabled
   public static  Client__c createClientData(string firstName, string lastName, string middleName, string email, string phone){
    Client__c cl = new Client__c();
    cl.First_Name__c = firstName;
    cl.Last_Name__c = lastName;
    cl.MiddleName__c = middleName;
    cl.Email_Id__c = email;
    cl.Phone__c = phone;
    insert cl;
    return cl;
   }

// Fetch all client with related addresses + count
   @AuraEnabled(cacheable=true)
   public static List<ClientWrapper> getClientProfile(){
   List<ClientWrapper> clientList = new List<ClientWrapper>();

  List<Client__c> clients = [
            SELECT Id, First_Name__c, MiddleName__c, Last_Name__c, Email_Id__c, Phone__c,
                   (SELECT Id FROM Client_Addresses__r)
            FROM Client__c
            ORDER BY CreatedDate DESC
        ];
 
    //Loop through eachclient and prepare wrapper with address count
    for (Client__c c : clients) {
            Integer addressCount = (c.Client_Addresses__r != null) ? c.Client_Addresses__r.size() : 0;
            clientList.add(new ClientWrapper(c, addressCount));
        } 
    return clientList; 
  }

//   Wrapper class to hold client + Address Count 
     public class ClientWrapper{
        @AuraEnabled public Id Id;
        @AuraEnabled public String firstName;
        @AuraEnabled public String middleName;
        @AuraEnabled public String lastName;
        @AuraEnabled public String email;
        @AuraEnabled public String phone;
        @AuraEnabled public Integer totalAddresses;
        @AuraEnabled public Integer client;
        // @AuraEnabled public List<Client_Addresses> addresses;

        public ClientWrapper(Client__c c, Integer count){
            this.Id = c.Id;
            this.firstName = c.First_Name__c;
            this.middleName = c.MiddleName__c;
            this.lastName = c.Last_Name__c;
            this.email = c.Email_Id__c;
            this.phone = c.Phone__c;
            this.totalAddresses = count; 
            // addresses = c.Client_Addresses;
        }
     }
}