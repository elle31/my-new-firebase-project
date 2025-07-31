
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitInspection } from "@/ai/flows/submit-inspection";
import { Textarea } from "@/components/ui/textarea";
import { generateInspectionReport } from "@/ai/flows/generate-inspection-report";
import { Wand2 } from "lucide-react";

const formSchema = z.object({
    vesselIdentifier: z.string().min(2, "Vessel/Gear ID is required."),
    inspectorName: z.string().min(2, "Inspector name is required."),
    inspectionDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "A valid inspection date is required.",
    }),
    notes: z.string().min(10, "Inspection notes must be at least 10 characters."),
    status: z.enum(["Pass", "Fail", "Needs Follow-up"], {
        required_error: "You need to select an inspection status.",
    }),
});

export default function InspectionPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      vesselIdentifier: "",
      inspectorName: "",
      inspectionDate: new Date().toISOString().split("T")[0],
      notes: "",
    },
  });

  async function handleGenerate() {
    setIsGenerating(true);
    try {
      const result = await generateInspectionReport();
      form.reset({
        ...form.getValues(), // keep existing values
        ...result, // overwrite with generated values
        inspectionDate: new Date().toISOString().split("T")[0],
      });
      toast({
        title: "Report Generated",
        description: "The inspection report has been auto-filled.",
      });
    } catch (error) {
       console.error("Report generation failed:", error);
      toast({
        title: "Generation Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitInspection(values);
      console.log(result);
      toast({
        title: "Inspection Submitted",
        description: result.message,
      });
      form.reset();
      router.push('/');
    } catch (error) {
      console.error("Inspection submission failed:", error);
      toast({
        title: "Submission Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-primary">
            Inspection Report
          </CardTitle>
          <CardDescription>
            Fill out the form to submit a new inspection report.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="vesselIdentifier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vessel / Gear ID</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., MV Neptune or GEAR-123" {...field} />
                    </FormControl>
                    <FormDescription>
                      The official identifier for the vessel or fishing gear.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="inspectorName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Inspector Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="inspectionDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Inspection Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Inspection Findings</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the findings of the inspection..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                     <FormDescription>
                      Provide a detailed summary of the inspection results.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Inspection Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inspection status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Pass">Pass</SelectItem>
                        <SelectItem value="Fail">Fail</SelectItem>
                        <SelectItem value="Needs Follow-up">Needs Follow-up</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Choose the final status of this inspection.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col-reverse sm:flex-row gap-2">
                <Button variant="outline" type="button" onClick={handleGenerate} disabled={isGenerating || isSubmitting} className="w-full sm:w-auto">
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Generating...' : 'Auto-generate'}
                </Button>
                <Button type="submit" className="w-full" disabled={isSubmitting || isGenerating}>
                    {isSubmitting ? 'Submitting...' : 'Submit Inspection Report'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
