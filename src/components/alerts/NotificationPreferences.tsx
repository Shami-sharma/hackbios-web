import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Bell, Mail, MessageSquare, Clock } from "lucide-react";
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

export function NotificationPreferences() {
  const [preferences, setPreferences] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("notification_preferences")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error && error.code !== "PGRST116") throw error;

      if (data) {
        setPreferences(data);
      } else {
        // Create default preferences
        const defaultPrefs = {
          user_id: user.id,
          email_enabled: true,
          push_enabled: true,
          sms_enabled: false,
          severity_threshold: "medium" as "low" | "medium" | "high" | "critical",
          alert_types: ALERT_TYPES.map(t => t.value) as ("smoke" | "dust" | "gas" | "green_loss" | "pollution_spike" | "ndvi_drop" | "device_offline")[],
        };
        
        const { data: newPrefs, error: insertError } = await supabase
          .from("notification_preferences")
          .insert([defaultPrefs])
          .select()
          .single();

        if (insertError) throw insertError;
        setPreferences(newPrefs);
      }
    } catch (error) {
      console.error("Error fetching preferences:", error);
      toast({
        title: "Error",
        description: "Failed to load notification preferences",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const savePreferences = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("notification_preferences")
        .update(preferences)
        .eq("id", preferences.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Notification preferences saved",
      });
    } catch (error) {
      console.error("Error saving preferences:", error);
      toast({
        title: "Error",
        description: "Failed to save preferences",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const toggleAlertType = (type: string) => {
    const currentTypes = preferences.alert_types || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t: string) => t !== type)
      : [...currentTypes, type];
    
    setPreferences({ ...preferences, alert_types: newTypes });
  };

  if (loading) {
    return (
      <Card className="p-6">
        <p className="text-center text-muted-foreground">Loading preferences...</p>
      </Card>
    );
  }

  if (!preferences) {
    return (
      <Card className="p-6">
        <p className="text-center text-muted-foreground">Please sign in to manage notification preferences</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Notification Channels */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notification Channels
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="email">Email Notifications</Label>
            </div>
            <Switch
              id="email"
              checked={preferences.email_enabled}
              onCheckedChange={(checked) =>
                setPreferences({ ...preferences, email_enabled: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="push">Push Notifications</Label>
            </div>
            <Switch
              id="push"
              checked={preferences.push_enabled}
              onCheckedChange={(checked) =>
                setPreferences({ ...preferences, push_enabled: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="sms">SMS Notifications</Label>
            </div>
            <Switch
              id="sms"
              checked={preferences.sms_enabled}
              onCheckedChange={(checked) =>
                setPreferences({ ...preferences, sms_enabled: checked })
              }
            />
          </div>
        </div>
      </Card>

      {/* Severity Threshold */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Severity Threshold</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Receive notifications only for alerts at or above this severity level
        </p>
        
        <Select
          value={preferences.severity_threshold}
          onValueChange={(value) =>
            setPreferences({ ...preferences, severity_threshold: value })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">Low and above</SelectItem>
            <SelectItem value="medium">Medium and above</SelectItem>
            <SelectItem value="high">High and above</SelectItem>
            <SelectItem value="critical">Critical only</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      {/* Alert Types */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Alert Types</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Select which types of alerts you want to receive
        </p>
        
        <div className="flex flex-wrap gap-2">
          {ALERT_TYPES.map((type) => (
            <Badge
              key={type.value}
              variant={
                preferences.alert_types?.includes(type.value)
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
      </Card>

      {/* Quiet Hours */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Quiet Hours
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Suppress non-critical notifications during these hours
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="start">Start Time</Label>
            <input
              id="start"
              type="time"
              value={preferences.quiet_hours_start || ""}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  quiet_hours_start: e.target.value,
                })
              }
              className="w-full mt-1 px-3 py-2 border rounded-md"
            />
          </div>
          <div>
            <Label htmlFor="end">End Time</Label>
            <input
              id="end"
              type="time"
              value={preferences.quiet_hours_end || ""}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  quiet_hours_end: e.target.value,
                })
              }
              className="w-full mt-1 px-3 py-2 border rounded-md"
            />
          </div>
        </div>
      </Card>

      <Button onClick={savePreferences} disabled={saving} className="w-full">
        {saving ? "Saving..." : "Save Preferences"}
      </Button>
    </div>
  );
}
