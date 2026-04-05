import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useSubmitApplication } from "@workspace/api-client-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
  program: z.string().min(2, "Program/major is required"),
  yearOfStudy: z.string().min(1, "Please select your year"),
  whyJoin: z.string().min(20, "Please tell us a bit more (at least 20 characters)"),
  discordHandle: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const mutation = useSubmitApplication();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: FormValues) => {
    mutation.mutate(
      {
        data: {
          fullName: values.fullName,
          email: values.email,
          program: values.program,
          yearOfStudy: values.yearOfStudy,
          whyJoin: values.whyJoin,
          discordHandle: values.discordHandle || null,
        },
      },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
      }
    );
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative z-10 w-full max-w-lg bg-[#0d0d18] border border-white/10 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* Purple top gradient bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#4F2683] via-purple-400 to-[#FFC726]" />

            <div className="p-8">
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                data-testid="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center py-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#4F2683]/20 border border-[#4F2683]/40 flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-[#FFC726]" />
                    </div>
                    <h2 className="text-2xl font-bold mb-3">Application Received</h2>
                    <p className="text-white/60 mb-8 max-w-sm">
                      Thanks for applying to Western Blockchain. We'll review your application and reach out soon.
                    </p>
                    <Button
                      onClick={handleClose}
                      className="bg-[#4F2683] hover:bg-[#4F2683]/80 text-white rounded-full px-8"
                      data-testid="modal-done-btn"
                    >
                      Done
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold mb-2">Join Western Blockchain</h2>
                      <p className="text-white/50 text-sm">
                        Fill out the form below and we'll be in touch about the next steps.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <Label htmlFor="fullName" className="text-white/70 text-sm mb-2 block">
                            Full Name <span className="text-[#FFC726]">*</span>
                          </Label>
                          <Input
                            id="fullName"
                            placeholder="Jane Smith"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-12 focus:border-[#4F2683] focus:ring-[#4F2683]/30"
                            data-testid="input-fullname"
                            {...register("fullName")}
                          />
                          {errors.fullName && (
                            <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>
                          )}
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="email" className="text-white/70 text-sm mb-2 block">
                            Email Address <span className="text-[#FFC726]">*</span>
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="you@uwo.ca"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-12 focus:border-[#4F2683] focus:ring-[#4F2683]/30"
                            data-testid="input-email"
                            {...register("email")}
                          />
                          {errors.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="program" className="text-white/70 text-sm mb-2 block">
                            Program / Major <span className="text-[#FFC726]">*</span>
                          </Label>
                          <Input
                            id="program"
                            placeholder="Computer Science"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-12 focus:border-[#4F2683] focus:ring-[#4F2683]/30"
                            data-testid="input-program"
                            {...register("program")}
                          />
                          {errors.program && (
                            <p className="text-red-400 text-xs mt-1">{errors.program.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="yearOfStudy" className="text-white/70 text-sm mb-2 block">
                            Year of Study <span className="text-[#FFC726]">*</span>
                          </Label>
                          <select
                            id="yearOfStudy"
                            className="w-full bg-white/5 border border-white/10 text-white rounded-xl h-12 px-3 focus:outline-none focus:border-[#4F2683] focus:ring-1 focus:ring-[#4F2683]/30 transition-colors"
                            data-testid="select-year"
                            {...register("yearOfStudy")}
                          >
                            <option value="" className="bg-[#0d0d18]">Select year</option>
                            <option value="1st Year" className="bg-[#0d0d18]">1st Year</option>
                            <option value="2nd Year" className="bg-[#0d0d18]">2nd Year</option>
                            <option value="3rd Year" className="bg-[#0d0d18]">3rd Year</option>
                            <option value="4th Year" className="bg-[#0d0d18]">4th Year</option>
                            <option value="Graduate" className="bg-[#0d0d18]">Graduate</option>
                            <option value="PhD" className="bg-[#0d0d18]">PhD</option>
                          </select>
                          {errors.yearOfStudy && (
                            <p className="text-red-400 text-xs mt-1">{errors.yearOfStudy.message}</p>
                          )}
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="whyJoin" className="text-white/70 text-sm mb-2 block">
                            Why do you want to join? <span className="text-[#FFC726]">*</span>
                          </Label>
                          <Textarea
                            id="whyJoin"
                            placeholder="Tell us about your interest in blockchain and what you hope to get out of the club..."
                            rows={4}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-[#4F2683] focus:ring-[#4F2683]/30 resize-none"
                            data-testid="textarea-why-join"
                            {...register("whyJoin")}
                          />
                          {errors.whyJoin && (
                            <p className="text-red-400 text-xs mt-1">{errors.whyJoin.message}</p>
                          )}
                        </div>

                        <div className="col-span-2">
                          <Label htmlFor="discordHandle" className="text-white/70 text-sm mb-2 block">
                            Discord Handle <span className="text-white/30 font-normal">(optional)</span>
                          </Label>
                          <Input
                            id="discordHandle"
                            placeholder="username#0000"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-12 focus:border-[#4F2683] focus:ring-[#4F2683]/30"
                            data-testid="input-discord"
                            {...register("discordHandle")}
                          />
                        </div>
                      </div>

                      {mutation.isError && (
                        <p className="text-red-400 text-sm text-center">
                          Something went wrong. Please try again.
                        </p>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        disabled={mutation.isPending}
                        className="w-full bg-[#FFC726] text-black hover:bg-[#FFC726]/90 rounded-full h-13 font-semibold mt-2"
                        data-testid="btn-submit-application"
                      >
                        {mutation.isPending ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                          </span>
                        ) : (
                          "Submit Application"
                        )}
                      </Button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
