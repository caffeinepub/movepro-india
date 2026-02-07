import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Migration "migration";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

(with migration = Migration.run)
actor {
  public type QuoteRequest = {
    id : Nat;
    childName : Text;
    parentsNames : Text;
    address : Text;
    preferredHours : Text;
    telephone : Text;
    email : Text;
    message : Text;
  };

  let maxQuoteRequests = 1000;
  let accessControlState = AccessControl.initState();

  include MixinAuthorization(accessControlState);

  var nextId = 0;
  let quoteRequests = Map.empty<Nat, QuoteRequest>();

  // Used by admin for debugging purposes, not needed for users
  public query ({ caller }) func getQuoteRequests() : async [QuoteRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can view quote requests");
    };
    quoteRequests.values().toArray();
  };

  public query ({ caller }) func getQuoteRequest(id : Nat) : async ?QuoteRequest {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can view quote requests");
    };
    quoteRequests.get(id);
  };

  public shared ({ caller }) func requestQuote(childName : Text, parentsNames : Text, address : Text, preferredHours : Text, telephone : Text, email : Text, message : Text) : async Nat {
    if (quoteRequests.size() >= maxQuoteRequests) {
      Runtime.trap("Too many quote requests");
    };

    let id = nextId;
    nextId += 1;

    let quoteRequest : QuoteRequest = {
      id;
      childName;
      parentsNames;
      address;
      preferredHours;
      telephone;
      email;
      message;
    };

    quoteRequests.add(id, quoteRequest);
    id;
  };
};
