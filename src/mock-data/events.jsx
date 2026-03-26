import { Calendar, Microscope, Music } from "lucide-react";

export const events = [
    {
        id: 1,
        title: "Upcoming: Grand Orientation Day 2026",
        category: "Event",
        icon: <Calendar size={20} />,
        date: "April 05, 2026",
        desc: "Join us for a comprehensive introduction to our 21st-century learning environment and meet our founding expert faculty.",
        img: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?q=80&w=2070",
    },
    {
        id: 2,
        title: "Launching: New-Age Robotics & AI Lab",
        category: "Academic",
        icon: <Microscope size={20} />,
        date: "April 10, 2026",
        desc: "Our state-of-the-art STEM center is ready to empower students with future-ready skills in robotics and automation.",
        img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
    },
    {
        id: 3,
        title: "Summer Creative Arts Workshop",
        category: "Arts",
        icon: <Music size={20} />,
        date: "May 15, 2026",
        desc: "A vibrant month-long program focused on music, dance, and fine arts to spark the creative genius in every child.",
        img: "https://i.pinimg.com/736x/8a/18/95/8a1895acd99ea7eb3642a043?q=80&w=2070",
    }
];
