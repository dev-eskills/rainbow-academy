import { BookOpen, Leaf, Microscope, Star } from "lucide-react";

export  const courses = [
        {
            title: "Outdoor Exploration",
            category: "Nature Love",
            age: "3 to 5",
            img: "https://i.pinimg.com/736x/de/d9/91/ded991e38537ba6762e83d65123ccf67.jpg   ",
            icon: <Leaf className="text-sky-100" size={18} />,
        },
        {
            title: "Mini Mozart Music",
            category: "Activity",
            age: "2 to 4",
            img: "https://i.pinimg.com/736x/19/3e/53/193e534bed1ca455799155232f483cc9.jpg",
            icon: <Star className="text-sky-100" size={18} />,
        },
        {
            title: "Yoga & Meditation",
            category: "Study",
            age: "4 to 6",
            img: "https://i.pinimg.com/1200x/a1/dd/20/a1dd2000615dbff4c24b844ce814a7a6.jpg",
            icon: <Microscope className="text-sky-100" size={18} />,
        },
        {
            title: "Junior Study Hub",
            category: "Study",
            age: "5 to 7",
            img: "https://i.pinimg.com/1200x/20/b0/74/20b074191d45cc663be8d82ee9c83d96.jpg",
            icon: <BookOpen className="text-sky-100" size={18} />,
        }
    ];
