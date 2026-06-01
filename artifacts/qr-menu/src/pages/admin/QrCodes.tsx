import { useState, useRef } from "react";
import {
  useListQrCodes,
  useCreateQrCode,
  useUpdateQrCode,
  useDeleteQrCode,
  getListQrCodesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Edit2, Trash2, ExternalLink, Copy, Download, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";

function QrCodeCard({ code }: { code: any }) {
  const { toast } = useToast();
  const canvasRef = useRef<HTMLDivElement>(null);
  const menuUrl = `${window.location.origin}/menu/${code.slug}`;

  const downloadQr = () => {
    const canvas = canvasRef.current?.querySelector("canvas");
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `qr-${code.slug}.png`;
    a.click();
    toast({ title: "QR Code downloaded!" });
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(menuUrl);
    toast({ title: "Link copied!" });
  };

  return (
    <Card className="overflow-hidden border-2 hover:border-primary/50 transition-colors">
      <CardContent className="p-0">
        {/* QR Code display */}
        <div className="bg-white flex flex-col items-center justify-center p-6 gap-3">
          <div ref={canvasRef} className="rounded-xl overflow-hidden shadow-md">
            <QRCodeCanvas
              value={menuUrl}
              size={180}
              bgColor="#ffffff"
              fgColor="#0d7a73"
              level="H"
              includeMargin
            />
          </div>
          <p className="text-xs text-center text-muted-foreground font-medium">
            {code.businessName || code.name}
          </p>
        </div>

        {/* Info */}
        <div className="p-4 border-t space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">{code.name}</p>
              {code.businessName && (
                <p className="text-xs text-muted-foreground">{code.businessName}</p>
              )}
            </div>
            <Badge variant={code.active ? "default" : "secondary"}>
              {code.active ? "Active" : "Inactive"}
            </Badge>
          </div>

          <div className="flex items-center gap-1.5 bg-muted rounded-lg px-3 py-2">
            <code className="text-xs flex-1 truncate text-muted-foreground">/menu/{code.slug}</code>
            <button onClick={copyUrl} className="text-muted-foreground hover:text-primary transition-colors shrink-0">
              <Copy className="h-3.5 w-3.5" />
            </button>
            <a href={menuUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors shrink-0">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <Button
            onClick={downloadQr}
            className="w-full gap-2"
            size="sm"
          >
            <Download className="h-4 w-4" />
            تحميل QR Code للطباعة
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function QrCodes() {
  const { data: qrCodes, isLoading } = useListQrCodes();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createMutation = useCreateQrCode();
  const updateMutation = useUpdateQrCode();
  const deleteMutation = useDeleteQrCode();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    businessName: "",
    whatsapp: "",
    instagram: "",
    tiktok: "",
    facebook: "",
    active: true,
  });

  const resetForm = () => {
    setFormData({ name: "", slug: "", description: "", businessName: "", whatsapp: "", instagram: "", tiktok: "", facebook: "", active: true });
    setEditingId(null);
  };

  const handleOpenNew = () => { resetForm(); setIsDialogOpen(true); };

  const handleOpenEdit = (code: any) => {
    setFormData({
      name: code.name, slug: code.slug,
      description: code.description || "", businessName: code.businessName || "",
      whatsapp: code.whatsapp || "", instagram: code.instagram || "",
      tiktok: code.tiktok || "", facebook: code.facebook || "",
      active: code.active ?? true,
    });
    setEditingId(code.id);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) return;
    const cleanData = Object.fromEntries(
      Object.entries(formData).map(([k, v]) => [k, v === "" ? undefined : v])
    ) as any;

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: cleanData }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListQrCodesQueryKey() });
          setIsDialogOpen(false);
          toast({ title: "QR Code updated!" });
        },
      });
    } else {
      createMutation.mutate({ data: cleanData }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListQrCodesQueryKey() });
          setIsDialogOpen(false);
          toast({ title: "QR Code created!" });
        },
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this QR code?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListQrCodesQueryKey() });
          toast({ title: "Deleted" });
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">QR Codes</h1>
          <p className="text-muted-foreground text-sm mt-1">حمل الـ QR واطبعه وحطه على الطاولة</p>
        </div>
        <Button onClick={handleOpenNew}>
          <Plus className="mr-2 h-4 w-4" /> إنشاء QR Code
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-80 w-full rounded-xl" />)}
        </div>
      ) : qrCodes?.length === 0 ? (
        <div className="border-2 border-dashed rounded-xl p-16 text-center">
          <QrCode className="h-12 w-12 mx-auto mb-4 text-muted-foreground/40" />
          <p className="text-muted-foreground">No QR codes yet. Create one to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qrCodes?.map((code) => (
            <div key={code.id} className="relative group">
              <QrCodeCard code={code} />
              <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="secondary" size="icon" className="h-7 w-7 shadow" onClick={() => handleOpenEdit(code)}>
                  <Edit2 className="h-3.5 w-3.5" />
                </Button>
                <Button variant="destructive" size="icon" className="h-7 w-7 shadow" onClick={() => handleDelete(code.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit QR Code" : "Create QR Code"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Internal Name *</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required placeholder="e.g. Main Menu" />
              </div>
              <div className="space-y-2">
                <Label>URL Slug *</Label>
                <Input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} required placeholder="e.g. cup-it" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Business Name (shown on menu)</Label>
              <Input value={formData.businessName} onChange={(e) => setFormData({ ...formData, businessName: e.target.value })} placeholder="cup-it" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-3">Social Links</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: "whatsapp", label: "WhatsApp" },
                  { key: "instagram", label: "Instagram" },
                  { key: "facebook", label: "Facebook" },
                  { key: "tiktok", label: "TikTok" },
                ].map(({ key, label }) => (
                  <div key={key} className="space-y-1.5">
                    <Label>{label}</Label>
                    <Input
                      value={(formData as any)[key]}
                      onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                      placeholder={`${label} link`}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 border-t pt-4">
              <Switch checked={formData.active} onCheckedChange={(v) => setFormData({ ...formData, active: v })} />
              <Label>Active (visible to public)</Label>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
