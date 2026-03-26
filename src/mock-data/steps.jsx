import { CalendarDays, CheckCircle, ClipboardCheck, MapPin } from "lucide-react";

export const steps = [
    {
        icon: <ClipboardCheck size={28} />,
        title: "Online Enquiry",
        desc: "Fill the quick enquiry form to register your interest for the 2026-27 session.",
        color: "bg-sky-50"
    },
    {
        icon: <CalendarDays size={28} />,
        title: "Interaction",
        desc: "A brief meeting with our expert educators to understand your child's potential.",
        color: "bg-slate-50"
    },
    {
        icon: <MapPin size={28} />,
        title: "Campus Visit",
        desc: "Experience our world-class hi-tech labs and international sports complexes.",
        color: "bg-sky-50"
    },
    {
        icon: <CheckCircle size={28} />,
        title: "Confirmation",
        desc: "Finalize the paperwork and officially welcome your child to the Rainbow family.",
        color: "bg-slate-50"
    }
];
