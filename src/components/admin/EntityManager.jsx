import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import EntityForm from "@/components/admin/EntityForm";
import StatusBadge from "@/components/admin/StatusBadge";

export default function EntityManager({ entity, title, description, fields, columns, defaults = {}, sort = "-updated_date", searchKeys = [], emptyLabel }) {
  const queryClient = useQueryClient();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin", entity],
    queryFn: async () => {
      const result = await base44.entities[entity].list({ sort, limit: 200 });
      return Array.isArray(result) ? result : result.items || [];
    },
  });

  const save = useMutation({
    mutationFn: (values) =>
      editing ? base44.entities[entity].update(editing.id, values) : base44.entities[entity].create(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", entity] });
      setOpen(false);
      setEditing(null);
      toast.success("Record saved");
    },
    onError: () => toast.error("That record could not be saved."),
  });

  const remove = useMutation({
    mutationFn: (id) => base44.entities[entity].delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", entity] });
      toast.success("Record deleted");
    },
    onError: () => toast.error("That record could not be deleted."),
  });

  const keys = searchKeys.length ? searchKeys : columns.map((c) => c.key);
  const filtered = useMemo(() => {
    if (!q.trim()) return rows;
    const term = q.toLowerCase();
    return rows.filter((row) => keys.some((k) => String(row[k] ?? "").toLowerCase().includes(term)));
  }, [rows, q, keys]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[24px] font-semibold tracking-tight">{title}</h1>
          {description && <p className="mt-1 max-w-2xl text-[13.5px] text-muted-foreground">{description}</p>}
        </div>
        <Button
          className="rounded-sm text-[11.5px] font-bold uppercase tracking-[0.14em]"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> New record
        </Button>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search records"
            aria-label="Search records"
            className="h-11 w-full rounded-sm border border-input bg-background pl-9 pr-3 text-[13.5px] outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <span className="text-[12px] text-muted-foreground">
          {filtered.length} of {rows.length}
        </span>
      </div>

      <div className="mt-4 overflow-x-auto rounded-sm border border-border bg-card">
        <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-border bg-secondary/60">
              {columns.map((col) => (
                <th key={col.key} scope="col" className="label-caps px-3 py-2.5 text-[9px] font-semibold text-muted-foreground">
                  {col.label}
                </th>
              ))}
              <th scope="col" className="label-caps px-3 py-2.5 text-right text-[9px] font-semibold text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-10 text-center text-[13px] text-muted-foreground">
                  Loading records…
                </td>
              </tr>
            )}
            {!isLoading && filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-10 text-center text-[13px] text-muted-foreground">
                  {emptyLabel || "No records yet. Use “New record” to add the first one."}
                </td>
              </tr>
            )}
            {filtered.map((row) => (
              <tr key={row.id} className="border-b border-border/70 last:border-0 hover:bg-secondary/30">
                {columns.map((col) => (
                  <td key={col.key} className="px-3 py-2.5 align-middle">
                    {col.badge ? <StatusBadge value={row[col.key]} /> : col.render ? col.render(row) : (row[col.key] || "—")}
                  </td>
                ))}
                <td className="px-3 py-2.5 text-right">
                  <div className="inline-flex gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(row);
                        setOpen(true);
                      }}
                      aria-label="Edit record"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm("Delete this record? This cannot be undone.")) remove.mutate(row.id);
                      }}
                      aria-label="Delete record"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setEditing(null); }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-heading">{editing ? `Edit ${title.toLowerCase()}` : `New ${title.toLowerCase()}`}</DialogTitle>
          </DialogHeader>
          <EntityForm
            fields={fields}
            record={editing}
            defaults={defaults}
            busy={save.isPending}
            onCancel={() => { setOpen(false); setEditing(null); }}
            onSubmit={(values) => save.mutate(values)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}