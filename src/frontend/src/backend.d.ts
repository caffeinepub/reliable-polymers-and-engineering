import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    id: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type ServiceType = {
    __kind__: "engineeringCapability";
    engineeringCapability: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "shapesAndRods";
    shapesAndRods: null;
} | {
    __kind__: "customPart";
    customPart: null;
};
export type Time = bigint;
export interface QuoteRequest {
    id: string;
    serviceType: ServiceType;
    name: string;
    email: string;
    company: string;
    timestamp: Time;
    materialType: MaterialType;
    projectDetails: string;
}
export type MaterialType = {
    __kind__: "abs";
    abs: null;
} | {
    __kind__: "ptfePtfe";
    ptfePtfe: null;
} | {
    __kind__: "acetal";
    acetal: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "peek";
    peek: null;
} | {
    __kind__: "ptfe";
    ptfe: null;
} | {
    __kind__: "uhmw";
    uhmw: null;
} | {
    __kind__: "polycarbonate";
    polycarbonate: null;
} | {
    __kind__: "ptfeBrz15";
    ptfeBrz15: null;
} | {
    __kind__: "peekCf30";
    peekCf30: null;
} | {
    __kind__: "nylon";
    nylon: null;
} | {
    __kind__: "ptfeGlas25";
    ptfeGlas25: null;
} | {
    __kind__: "polypropylene";
    polypropylene: null;
} | {
    __kind__: "ptfeCn15";
    ptfeCn15: null;
};
export interface backendInterface {
    contactMessagesToTextArray(): Promise<Array<string>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllQuoteRequests(): Promise<Array<QuoteRequest>>;
    quoteRequestsToTextArray(): Promise<Array<string>>;
    submitContactMessage(name: string, email: string, message: string): Promise<string>;
    submitQuoteRequest(name: string, email: string, company: string, serviceType: ServiceType, materialType: MaterialType, projectDetails: string): Promise<string>;
}
