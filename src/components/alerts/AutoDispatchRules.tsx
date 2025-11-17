import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Trash2, Edit } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const ALERT_TYPES = [
  { value: "smoke", label: "Smoke" },
  { value: "dust", label: "Dust" },
  { value: "gas", label: "Gas" },
  { value: "green_loss", label: "Green Loss" },
  { value: "pollution_spike", label: "Pollution Spike" },
  { value: "ndvi_drop", label: "NDVI Drop" },
  { value: "device_offline", label: "Device Offline" },
];

export function AutoDispatchRules() {
  const [rules, setRules] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const { toast } = useToast();

  const defaultRule = {
    name: "",
    enabled: true,
    priority: 0,
    alert_types: [] as ("smoke" | "dust" | "gas" | "green_loss" | "pollution_spike" | "ndvi_drop" | "device_offline")[],
    min_severity: "medium" as "low" | "medium" | "high" | "critical",
    sectors: [] as string[],
    team_id: null as string | null,
    auto_dispatch_enabled: true,
    notification_template: "",
  };

  const [formData, setFormData] = useState(defaultRule);

  useEffect(() => {
    fetchRules();
    fetchTeams();
  }, []);

  const fetchRules = async () => {
    try {
      const { data, error } = await supabase
        .from("auto_dispatch_rules")
        .select(`
          *,
          field_teams (
            name
          )
        `)
        .order("priority", { ascending: false });

      if (error) throw error;
      setRules(data || []);
    } catch (error) {
      console.error("Error fetching rules:", error);
      toast({
        title: "Error",
        description: "Failed to load dispatch rules",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchTeams = async () => {
    try {
      const { data, error } = await supabase
        .from("field_teams")
        .select("*");

      if (error) throw error;
      setTeams(data || []);
    } catch (error) {
      console.error("Error fetching teams:", error);
    }
  };

  const openDialog = (rule?: any) => {
    if (rule) {
      setEditingRule(rule);
      setFormData(rule);
    } else {
      setEditingRule(null);
      setFormData(defaultRule);
    }
    setShowDialog(true);
  };

  const saveRule = async () => {
    try {
      if (editingRule) {
        const { error } = await supabase
          .from("auto_dispatch_rules")
          .update(formData)
          .eq("id", editingRule.id);

        if (error) throw error;
        toast({ title: "Success", description: "Rule updated" });
      } else {
        const { error } = await supabase
          .from("auto_dispatch_rules")
          .insert([formData]);

        if (error) throw error;
        toast({ title: "Success", description: "Rule created" });
      }

      setShowDialog(false);
      fetchRules();
    } catch (error) {
      console.error("Error saving rule:", error);
      toast({
        title: "Error",
        description: "Failed to save rule",
        variant: "destructive",
      });
    }
  };

  const deleteRule = async (id: string) => {
    try {
      const { error } = await supabase
        .from("auto_dispatch_rules")
        .delete()
        .eq("id", id);

      if (error) throw error;
      toast({ title: "Success", description: "Rule deleted" });
      fetchRules();
    } catch (error) {
      console.error("Error deleting rule:", error);
      toast({
        title: "Error",
        description: "Failed to delete rule",
        variant: "destructive",
      });
    }
  };

  const toggleRuleStatus = async (id: string, enabled: boolean) => {
    try {
      const { error } = await supabase
        .from("auto_dispatch_rules")
        .update({ enabled })
        .eq("id", id);

      if (error) throw error;
      fetchRules();
    } catch (error) {
      console.error("Error toggling rule:", error);
    }
  };

  const toggleAlertType = (type: string) => {
    const currentTypes = formData.alert_types || [];
    const alertType = type as "smoke" | "dust" | "gas" | "green_loss" | "pollution_spike" | "ndvi_drop" | "device_offline";
    const newTypes = currentTypes.includes(alertType)
      ? currentTypes.filter((t) => t !== alertType)
      : [...currentTypes, alertType];
    
    setFormData({ ...formData, alert_types: newTypes });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Auto-Dispatch Rules</h3>
          <p className="text-sm text-muted-foreground">
            Configure automatic team dispatch based on alert conditions
          </p>
        </div>
        <Button onClick={() => openDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Rule
        </Button>
      </div>

      {loading ? (
        <Card className="p-6 text-center">
          <p className="text-muted-foreground">Loading rules...</p>
        </Card>
      ) : rules.length === 0 ? (
        <Card className="p-6 text-center">
          <p className="text-muted-foreground">No dispatch rules configured</p>
        </Card>
      ) : (
        rules.map((rule) => (
          <Card key={rule.id} className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold">{rule.name}</h4>
                  <Badge variant={rule.enabled ? "default" : "secondary"}>
                    {rule.enabled ? "Active" : "Inactive"}
                  </Badge>
                  <Badge variant="outline">Priority: {rule.priority}</Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Min Severity:</span> {rule.min_severity}
                  </div>
                  
                  {rule.alert_types && rule.alert_types.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Alert Types:</span>
                      {rule.alert_types.map((type: string) => (
                        <Badge key={type} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {rule.field_teams && (
                    <div>
                      <span className="font-medium">Team:</span> {rule.field_teams.name}
                    </div>
                  )}

                  {rule.sectors && rule.sectors.length > 0 && (
                    <div>
                      <span className="font-medium">Sectors:</span> {rule.sectors.join(", ")}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={rule.enabled}
                  onCheckedChange={(checked) => toggleRuleStatus(rule.id, checked)}
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openDialog(rule)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => deleteRule(rule.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))
      )}

      {/* Rule Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingRule ? "Edit Rule" : "Create Rule"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Rule Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Critical Pollution Auto-Dispatch"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Input
                  id="priority"
                  type="number"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                />
              </div>

              <div>
                <Label htmlFor="min_severity">Minimum Severity</Label>
                <Select
                  value={formData.min_severity}
                  onValueChange={(value: "low" | "medium" | "high" | "critical") => setFormData({ ...formData, min_severity: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Alert Types</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {ALERT_TYPES.map((type) => (
                  <Badge
                    key={type.value}
                    variant={
                      formData.alert_types?.includes(type.value as any)
                        ? "default"
                        : "outline"
                    }
                    className="cursor-pointer"
                    onClick={() => toggleAlertType(type.value)}
                  >
                    {type.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="team">Dispatch Team</Label>
              <Select
                value={formData.team_id || ""}
                onValueChange={(value) => setFormData({ ...formData, team_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select team" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="enabled">Rule Enabled</Label>
              <Switch
                id="enabled"
                checked={formData.enabled}
                onCheckedChange={(checked) => setFormData({ ...formData, enabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="auto_dispatch">Auto-Dispatch Enabled</Label>
              <Switch
                id="auto_dispatch"
                checked={formData.auto_dispatch_enabled}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, auto_dispatch_enabled: checked })
                }
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={saveRule} className="flex-1">
                {editingRule ? "Update Rule" : "Create Rule"}
              </Button>
              <Button variant="outline" onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
