export interface DocumentChecklist {
  service: string;
  commonDocuments: string[];
  questionsToAsk: string[];
}

export const governmentDocumentChecklists: DocumentChecklist[] = [
  {
    service: "driver_license_renewal",
    commonDocuments: ["current_license", "identity_document", "proof_of_address"],
    questionsToAsk: ["fee", "vision_test", "delivery_time"],
  },
  {
    service: "vehicle_registration",
    commonDocuments: ["title", "insurance", "identification", "inspection_if_required"],
    questionsToAsk: ["taxes", "plates", "expiration_date"],
  },
  {
    service: "address_change",
    commonDocuments: ["identification", "proof_of_new_address"],
    questionsToAsk: ["deadline", "replacement_document", "online_confirmation"],
  },
  {
    service: "driving_test",
    commonDocuments: ["permit", "identification", "insurance", "vehicle_registration"],
    questionsToAsk: ["test_format", "vehicle_requirements", "results"],
  },
];
