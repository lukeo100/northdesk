"use client";

import { useState } from "react";
import Link from "next/link";
import { RiDeleteBinLine, RiMore2Fill, RiPencilLine } from "@remixicon/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteTicketDialog } from "@/components/delete-ticket-dialog";
import type { Ticket } from "@/types/ticket";

// The three dot menu on each ticket in the list: Edit and Delete.
// The dialog sits next to the menu (not inside it) because the menu content disappears when it closes.
export function TicketActionsMenu({
  ticket,
  onDeleted,
}: {
  ticket: Pick<Ticket, "id" | "title">;
  onDeleted: () => void;
}) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${ticket.title}`} />}
        >
          <RiMore2Fill />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem render={<Link href={`/tickets/${ticket.id}/edit?ref=${encodeURIComponent("/")}`} />}>
            <RiPencilLine />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
            <RiDeleteBinLine />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteTicketDialog
        ticket={ticket}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onDeleted={onDeleted}
      />
    </>
  );
}
