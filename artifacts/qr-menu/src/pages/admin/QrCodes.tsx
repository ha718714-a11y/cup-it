import { useState } from "react";
import { 
  useListQrCodes, 
  useCreateQrCode, 
  useUpdateQrCode, 
  useDeleteQrCode 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Edit2, Trash2, ExternalLink, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
    active: true
  });

  const resetForm = () => {
    setFormData({
      name: "",
      slug: "",
      description: "",
      businessName: "",
      whatsapp: "",
      instagram: "",
      tiktok: "",
      facebook: "",
      active: true
    });
    setEditingId(null);
  };

  const handleOpenNew = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (code: any) => {
    setFormData({
      name: code.name,
      slug: code.slug,
      description: code.description || "",
      businessName: code.businessName || "",
      whatsapp: code.whatsapp || "",
      instagram: code.instagram || "",
      tiktok: code.tiktok || "",
      facebook: code.facebook || "",
      active: code.active ?? true
    });
    setEditingId(code.id);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) return;

    // Filter empty strings to undefined
    const cleanData = Object.fromEntries(
      Object.entries(formData).map(([k, v]) => [k, v === "" ? undefined : v])
    ) as any;

    if (editingId) {
      updateMutation.mutate(
        { id: editingId, data: cleanData },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/qr-codes"] });
            setIsDialogOpen(false);
            toast({ title: "QR Code updated successfully" });
          }
        }
      );
    } else {
      createMutation.mutate(
        { data: cleanData },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/qr-codes"] });
            setIsDialogOpen(false);
            toast({ title: "QR Code created successfully" });
          }
        }
      );
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this QR code?")) {
      deleteMutation.mutate(
        { id },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/qr-codes"] });
            toast({ title: "QR Code deleted" });
          }
        }
      );
    }
  };

  const getUrl = (slug: string) => `${window.location.origin}/menu/${slug}`;

  const copyUrl = (slug: string) => {
    navigator.clipboard.writeText(getUrl(slug));
    toast({ title: "URL copied to clipboard" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">QR Codes</h1>
        <Button onClick={handleOpenNew}>
          <Plus className="mr-2 h-4 w-4" /> Create QR Code
        </Button>
      </div>

      <div className="border rounded-lg bg-card overflow-x-auto">
        {isLoading ? (
          <div className="p-4 space-y-4">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name / Business</TableHead>
                <TableHead>Public URL</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {qrCodes?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No QR codes found. Create one to publish your menu.
                  </TableCell>
                </TableRow>
              ) : (
                qrCodes?.map((code) => (
                  <TableRow key={code.id}>
                    <TableCell>
                      <div className="font-medium">{code.name}</div>
                      {code.businessName && <div className="text-xs text-muted-foreground">{code.businessName}</div>}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 max-w-[200px] sm:max-w-xs">
                        <code className="text-xs bg-muted px-2 py-1 rounded truncate">
                          /menu/{code.slug}
                        </code>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyUrl(code.slug)}>
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
                          <a href={getUrl(code.slug)} target="_blank" rel="noreferrer">
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={code.active ? "default" : "secondary"}>
                        {code.active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(code)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(code.id)} className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit QR Code" : "Create QR Code"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Internal Name <span className="text-destructive">*</span></Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g. Table 1, Front Door"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">URL Slug <span className="text-destructive">*</span></Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                  required
                  placeholder="e.g. table-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name (Displayed on Menu)</Label>
              <Input
                id="businessName"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Hassan's Cafe"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="border-t pt-4 mt-4">
              <h4 className="text-sm font-medium mb-3">Social Links (Optional)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp URL</Label>
                  <Input
                    id="whatsapp"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="https://wa.me/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram URL</Label>
                  <Input
                    id="instagram"
                    value={formData.instagram}
                    onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook URL</Label>
                  <Input
                    id="facebook"
                    value={formData.facebook}
                    onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                    placeholder="https://facebook.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tiktok">TikTok URL</Label>
                  <Input
                    id="tiktok"
                    value={formData.tiktok}
                    onChange={(e) => setFormData({ ...formData, tiktok: e.target.value })}
                    placeholder="https://tiktok.com/..."
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 border-t pt-4 mt-4">
              <Switch
                id="active"
                checked={formData.active}
                onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
              />
              <Label htmlFor="active">Active (Visible to public)</Label>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
