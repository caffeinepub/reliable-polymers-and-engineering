import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { MaterialType, ServiceType } from "../backend.d";
import { useSubmitQuoteRequest } from "../hooks/useQueries";

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    serviceType: "",
    materialType: "",
    projectDetails: "",
  });

  const mutation = useSubmitQuoteRequest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const serviceMap: Record<string, ServiceType> = {
      customPart: { __kind__: "customPart", customPart: null },
      shapesAndRods: { __kind__: "shapesAndRods", shapesAndRods: null },
      engineeringCapability: {
        __kind__: "engineeringCapability",
        engineeringCapability: null,
      },
      other: { __kind__: "other", other: "Other" },
    };

    const materialMap: Record<string, MaterialType> = {
      peek: { __kind__: "peek", peek: null },
      nylon: { __kind__: "nylon", nylon: null },
      acetal: { __kind__: "acetal", acetal: null },
      ptfe: { __kind__: "ptfe", ptfe: null },
      uhmw: { __kind__: "uhmw", uhmw: null },
      polycarbonate: { __kind__: "polycarbonate", polycarbonate: null },
      abs: { __kind__: "abs", abs: null },
      polypropylene: { __kind__: "polypropylene", polypropylene: null },
      other: { __kind__: "other", other: "Other" },
    };

    mutation.mutate({
      name: form.name,
      email: form.email,
      company: form.company,
      serviceType: serviceMap[form.serviceType] ?? {
        __kind__: "other",
        other: form.serviceType,
      },
      materialType: materialMap[form.materialType] ?? {
        __kind__: "other",
        other: form.materialType,
      },
      projectDetails: form.projectDetails,
    });
  };

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="py-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-orange font-semibold text-sm uppercase tracking-widest">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Request a Quote
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mt-4" />
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            Fill out the form below and our team will respond within 24 hours
            with a detailed quote.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {mutation.isSuccess ? (
              <div
                data-ocid="quote.success_state"
                className="bg-green-900/30 border border-green-500/40 rounded-xl p-10 text-center"
              >
                <CheckCircle
                  className="text-green-400 mx-auto mb-4"
                  size={48}
                />
                <h3 className="text-white text-xl font-bold mb-2">
                  Quote Request Submitted!
                </h3>
                <p className="text-white/70">
                  Thank you! Our team will contact you within 24 hours.
                </p>
                <Button
                  className="mt-6 bg-orange hover:bg-orange-dark text-white rounded-full"
                  onClick={() => mutation.reset()}
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form
                data-ocid="quote.modal"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-white/80 text-sm">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      data-ocid="quote.input"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="John Smith"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-white/80 text-sm">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      data-ocid="quote.input"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="john@company.com"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-lg"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="company" className="text-white/80 text-sm">
                    Company
                  </Label>
                  <Input
                    id="company"
                    data-ocid="quote.input"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Your Company Name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-lg"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label className="text-white/80 text-sm">
                      Service Type
                    </Label>
                    <Select onValueChange={(v) => update("serviceType", v)}>
                      <SelectTrigger
                        data-ocid="quote.select"
                        className="bg-white/10 border-white/20 text-white rounded-lg"
                      >
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="customPart">
                          Custom Part (CNC/Machining)
                        </SelectItem>
                        <SelectItem value="shapesAndRods">
                          Shapes &amp; Rods
                        </SelectItem>
                        <SelectItem value="engineeringCapability">
                          Engineering Capability
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-white/80 text-sm">
                      Material Type
                    </Label>
                    <Select onValueChange={(v) => update("materialType", v)}>
                      <SelectTrigger
                        data-ocid="quote.select"
                        className="bg-white/10 border-white/20 text-white rounded-lg"
                      >
                        <SelectValue placeholder="Select material" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="peek">PEEK</SelectItem>
                        <SelectItem value="nylon">Nylon (PA)</SelectItem>
                        <SelectItem value="acetal">
                          POM / Acetal (Delrin)
                        </SelectItem>
                        <SelectItem value="ptfe">PTFE (Teflon)</SelectItem>
                        <SelectItem value="uhmw">UHMW-PE</SelectItem>
                        <SelectItem value="polycarbonate">
                          Polycarbonate (PC)
                        </SelectItem>
                        <SelectItem value="abs">ABS</SelectItem>
                        <SelectItem value="polypropylene">
                          Polypropylene (PP)
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="details" className="text-white/80 text-sm">
                    Project Details
                  </Label>
                  <Textarea
                    id="details"
                    data-ocid="quote.textarea"
                    value={form.projectDetails}
                    onChange={(e) => update("projectDetails", e.target.value)}
                    placeholder="Describe your project: dimensions, quantities, tolerances, application, special requirements..."
                    rows={5}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-lg resize-none"
                  />
                </div>

                {mutation.isError && (
                  <div
                    data-ocid="quote.error_state"
                    className="flex items-center gap-2 text-red-400 text-sm"
                  >
                    <AlertCircle size={16} />
                    Failed to submit. Please try again.
                  </div>
                )}

                <Button
                  type="submit"
                  data-ocid="quote.submit_button"
                  disabled={mutation.isPending}
                  className="w-full bg-orange hover:bg-orange-dark text-white font-bold uppercase tracking-wider rounded-full py-3 transition-colors"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 animate-spin" size={16} />{" "}
                      Submitting...
                    </>
                  ) : (
                    "SUBMIT QUOTE REQUEST"
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-bold text-lg mb-4">
                Why Choose RPE?
              </h3>
              <ul className="space-y-3">
                {[
                  "24-hour quote turnaround guarantee",
                  "ISO-compliant quality control process",
                  "50+ engineering plastics in stock",
                  "No minimum order quantity",
                  "Global shipping to 20+ countries",
                  "Dedicated account manager",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-white/80 text-sm"
                  >
                    <span className="text-orange mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-orange rounded-xl p-6">
              <h3 className="text-white font-bold text-lg mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="text-white/90 text-sm mb-4">
                Our technical team is ready to help with your project
                requirements.
              </p>
              <div className="text-white font-bold text-sm">
                📞 +1 (800) RPE-PLST
              </div>
              <div className="text-white/80 text-sm mt-1">
                ✉ info@reliablepolymers.com
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
