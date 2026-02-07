import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  // The previous version was an empty actor,
  // so OldActor is simply an empty record.
  type OldActor = {};
  type QuoteRequest = {
    id : Nat;
    childName : Text;
    parentsNames : Text;
    address : Text;
    preferredHours : Text;
    telephone : Text;
    email : Text;
    message : Text;
  };
  type NewActor = {
    quoteRequests : Map.Map<Nat, QuoteRequest>;
    nextId : Nat;
    maxQuoteRequests : Nat;
  };

  // Create new fields with initial values.
  // The initial value of quoteRequests is an empty Map
  // The initial value of nextId is 0
  // The initial value of maxQuoteRequests is 1000

  public func run(_old : OldActor) : NewActor {
    {
      quoteRequests = Map.empty<Nat, QuoteRequest>();
      nextId = 0;
      maxQuoteRequests = 1000;
    };
  };
};
