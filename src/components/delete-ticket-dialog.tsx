"use client";

import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteTicket } from "@/lib/tickets";
import { bumpTicketsVersion } from "@/lib/tickets-version";
import type { Ticket } from "@/types/ticket";

// Delete confirmation (wireframe 5). Used from the list menu and the detail page.
// It has no trigger of its own: the parent decides when it is open (a menu item or a button).
// The parent also decides what happens after a successful delete (remove the row, or go back to the list).
export function DeleteTicketDialog({
  ticket,
  open,
  onOpenChange,
  onDeleted,
}: {
  ticket: Pick<Ticket, "id" | "title">;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}) {
  async function handleDelete() {
    try {
      await deleteTicket(ticket.id);
      toast.success("Ticket deleted");
      bumpTicketsVersion(); // tell the list page to re-fetch
      onDeleted();
    } catch (e) {
      // The ticket stays in place if the delete failed.
      toast.error(e instanceof Error ? e.message : "Could not delete the ticket");
    }
    onOpenChange(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this ticket?</AlertDialogTitle>
          <AlertDialogDescription>
            &quot;{ticket.title}&quot; will be permanently removed. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleDelete}>
            Delete ticket
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
