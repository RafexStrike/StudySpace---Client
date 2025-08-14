import { createBrowserRouter } from "react-router";
import ChatbotInterface from "../components/ChatBotInterface";
import ChatLayout from "../layouts/ChatLayout/ChatLayout";

export const router = createBrowserRouter([
    {
        path: "/chatbotinterface",
        Component: ChatbotInterface,
    },
    {
        path: "/chat",
        Component: ChatLayout,
        children: [
            {
                
            }
        ]
    }
])