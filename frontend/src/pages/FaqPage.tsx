import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export default function FAQPage() {
  const faqs = [
    {
      question: "What preparations are needed before making an appointment?",
      answer:
        "Before making an appointment, we recommend identifying your concerns or goals for the session, ensuring a quiet and private space for online consultations (if applicable), and having any relevant medical or personal history on hand to help your mental health professional understand your situation better.",
    },
    {
      question:
        "If there is an unavoidable need, can the appointment be cancelled?",
      answer:
        "You can cancel a pending appointment on the Appointments page.",
    },
  ];

  return (
    <div className="h-screen max-w-7xl mx-auto px-4 py-12">
      <div className="bg-green-200  rounded-lg p-8">
        <h1 className="text-4xl font-bold text-green-800 mb-4">FAQs</h1>
        <p className="text-green-700 mb-8 leading-relaxed">
          Common questions about appointments.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Collapsible key={index}>
              <CollapsibleTrigger className="flex items-center justify-between w-full bg-white/50 hover:bg-white/70 rounded-lg p-4 text-left transition-colors">
                <span className="text-green-800 font-medium">
                  {faq.question}
                </span>
                <ChevronDown className="h-5 w-5 text-green-600 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </CollapsibleTrigger>
              <CollapsibleContent className="bg-white/30 rounded-lg mt-2 p-4">
                <p className="text-green-700">{faq.answer}</p>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </div>
  );
}
