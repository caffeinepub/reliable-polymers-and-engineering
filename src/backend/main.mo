import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";

actor {
  type ServiceType = {
    #customPart;
    #shapesAndRods;
    #engineeringCapability;
    #other : Text;
  };

  type MaterialType = {
    #ptfe;
    #abs;
    #polycarbonate;
    #nylon;
    #acetal;
    #polypropylene;
    #uhmw;
    #peek;
    #peekCf30;
    #ptfePtfe;
    #ptfeCn15;
    #ptfeBrz15;
    #ptfeGlas25;
    #other : Text;
  };

  module QuoteRequest {
    public type QuoteRequest = {
      id : Text;
      name : Text;
      email : Text;
      company : Text;
      timestamp : Time.Time;
      serviceType : ServiceType;
      materialType : MaterialType;
      projectDetails : Text;
    };

    public func compare(qr1 : QuoteRequest, qr2 : QuoteRequest) : Order.Order {
      Text.compare(qr1.id, qr2.id);
    };

    public func toText(quote : QuoteRequest) : Text {
      quote.id # " - " # quote.name # " - " # quote.email;
    };
  };

  module ContactMessage {
    public type ContactMessage = {
      id : Text;
      name : Text;
      email : Text;
      message : Text;
      timestamp : Time.Time;
    };

    public func compare(cm1 : ContactMessage, cm2 : ContactMessage) : Order.Order {
      Text.compare(cm1.id, cm2.id);
    };

    public func toText(message : ContactMessage) : Text {
      message.id # " - " # message.name # " - " # message.email;
    };
  };

  let quoteRequests = Map.empty<Text, QuoteRequest.QuoteRequest>();
  var quoteRequestIdCounter = 0;

  let messages = Map.empty<Text, ContactMessage.ContactMessage>();
  var messageIdCounter = 0;

  public shared ({ caller }) func submitQuoteRequest(
    name : Text,
    email : Text,
    company : Text,
    serviceType : ServiceType,
    materialType : MaterialType,
    projectDetails : Text,
  ) : async Text {
    let id = quoteRequestIdCounter.toText() # "_" # Time.now().toText();
    quoteRequestIdCounter += 1;
    let quote : QuoteRequest.QuoteRequest = {
      id;
      name;
      email;
      company;
      timestamp = Time.now();
      serviceType;
      materialType;
      projectDetails;
    };
    quoteRequests.add(id, quote);
    id;
  };

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async Text {
    let id = messageIdCounter.toText() # "_" # Time.now().toText();
    messageIdCounter += 1;
    let contact : ContactMessage.ContactMessage = {
      id;
      name;
      email;
      message;
      timestamp = Time.now();
    };
    messages.add(id, contact);
    id;
  };

  public query ({ caller }) func getAllQuoteRequests() : async [QuoteRequest.QuoteRequest] {
    quoteRequests.values().toArray().sort();
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage.ContactMessage] {
    messages.values().toArray().sort();
  };

  public query ({ caller }) func quoteRequestsToTextArray() : async [Text] {
    quoteRequests.values().toArray().map(func(quote) { QuoteRequest.toText(quote) });
  };

  public query ({ caller }) func contactMessagesToTextArray() : async [Text] {
    messages.values().toArray().map(func(message) { ContactMessage.toText(message) });
  };
};
