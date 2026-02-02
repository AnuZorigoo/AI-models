import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send } from "lucide-react";

export const ChatAssistant = () => {
  return (
    <DropdownMenu>
      <div className="w-95">
        <DropdownMenuContent
          className="w-95 h-118 flex flex-col justify-between"
          align="start"
        >
          <div>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-medium text-sm p-2">
                Chat Assistant
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup className="p-6">
              <p className="bg-black text-white rounded p-2 w-64.5 text-sm ">
                How can I help you today?
              </p>
            </DropdownMenuGroup>
          </div>

          <DropdownMenuGroup>
            <DropdownMenuSeparator />
            <div className="w-full flex justify-around">
              <Input placeholder="Type your message..." className="w-64" />
              <Button className="rounded-full">
                <Send />
              </Button>
            </div>
          </DropdownMenuGroup>
        </DropdownMenuContent>
        <DropdownMenuTrigger asChild>
          <Button variant="default" className="rounded-full">
            <MessageCircle />
          </Button>
        </DropdownMenuTrigger>
      </div>
    </DropdownMenu>
  );
};
