"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { RiInboxLine } from "@remixicon/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TicketActionsMenu } from "@/components/ticket-actions-menu";
import { PriorityBadge, StatusBadge } from "@/components/ticket-badges";
import { formatDate } from "@/lib/format";
import type { TicketWithCategory } from "@/types/ticket";

// Ticket list (wireframes 1 and 6). Pure presentation: it only renders the tickets it is given.
// Wide screens get a table, phones get one card per ticket so nothing is cut off.
// Clicking anywhere on a row or card opens the ticket. The title is also a real link, so keyboard
// users and "open in new tab" still work. The three dot menu stops the click so it does not navigate.
export function TicketTable({
  tickets,
  onDeleted,
}: {
  tickets: TicketWithCategory[];
  onDeleted: (id: string) => void;
}) {
  const router = useRouter();

  if (tickets.length === 0) {
    return <TicketEmptyState />;
  }

  const open = (id: string) => router.push(`/tickets/${id}`);

  return (
    <>
      {/* Phones: one card per ticket (wireframe 6) */}
      <ul className="flex flex-col gap-3 md:hidden">
        {tickets.map((ticket) => (
          <li
            key={ticket.id}
            onClick={() => open(ticket.id)}
            className="flex cursor-pointer flex-col gap-3 rounded-lg border bg-card p-4 shadow-xs transition-colors hover:bg-muted/50"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-medium break-words">
                <Link
                  href={`/tickets/${ticket.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="hover:underline"
                >
                  {ticket.title}
                </Link>
              </h2>
              <div className="-my-1 -mr-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                <TicketActionsMenu ticket={ticket} onDeleted={() => onDeleted(ticket.id)} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <PriorityBadge priority={ticket.priority} />
              <StatusBadge status={ticket.status} />
              <Badge variant="outline">{ticket.categories?.name ?? "Uncategorised"}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {ticket.staff_name} · {formatDate(ticket.created_at)}
            </p>
          </li>
        ))}
      </ul>

      {/* Tablets and desktops: table */}
      <div className="hidden rounded-lg border bg-card shadow-xs md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Staff</TableHead>
              <TableHead className="hidden lg:table-cell">Created</TableHead>
              <TableHead className="w-12">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                onClick={() => open(ticket.id)}
                className="cursor-pointer"
              >
                <TableCell className="max-w-64 truncate font-medium">
                  <Link
                    href={`/tickets/${ticket.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="hover:underline"
                  >
                    {ticket.title}
                  </Link>
                </TableCell>
                <TableCell>{ticket.categories?.name ?? "Uncategorised"}</TableCell>
                <TableCell>
                  <PriorityBadge priority={ticket.priority} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={ticket.status} />
                </TableCell>
                <TableCell className="hidden md:table-cell">{ticket.staff_name}</TableCell>
                <TableCell className="hidden lg:table-cell">{formatDate(ticket.created_at)}</TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end">
                    <TicketActionsMenu ticket={ticket} onDeleted={() => onDeleted(ticket.id)} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

// Shown when there are no tickets, or no tickets match the filters.
export function TicketEmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-12 text-center">
      <RiInboxLine className="size-8 text-muted-foreground" aria-hidden="true" />
      <h2 className="text-lg font-medium">No tickets found</h2>
      <p className="text-sm text-muted-foreground">
        Try changing your search or filters, or create a new ticket.
      </p>
      <Button render={<Link href="/tickets/new" />} nativeButton={false}>
        New ticket
      </Button>
    </div>
  );
}

// Loading state: rows of skeletons while tickets are fetched.
export function TicketTableSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-busy="true" aria-label="Loading tickets">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-12 w-full" />
      ))}
    </div>
  );
}
