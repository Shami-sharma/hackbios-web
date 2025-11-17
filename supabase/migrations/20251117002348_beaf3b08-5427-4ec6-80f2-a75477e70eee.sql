-- Create enum for alert severity levels
CREATE TYPE public.alert_severity AS ENUM ('low', 'medium', 'high', 'critical');

-- Create enum for alert status
CREATE TYPE public.alert_status AS ENUM ('active', 'acknowledged', 'in_progress', 'resolved', 'dismissed');

-- Create enum for alert types
CREATE TYPE public.alert_type AS ENUM ('smoke', 'dust', 'gas', 'green_loss', 'pollution_spike', 'ndvi_drop', 'device_offline');

-- Create enum for dispatch status
CREATE TYPE public.dispatch_status AS ENUM ('pending', 'dispatched', 'en_route', 'on_site', 'completed', 'cancelled');

-- Create alerts table
CREATE TABLE public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type public.alert_type NOT NULL,
  severity public.alert_severity NOT NULL,
  status public.alert_status NOT NULL DEFAULT 'active',
  title TEXT NOT NULL,
  description TEXT,
  location_name TEXT NOT NULL,
  sector TEXT,
  zone TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  ndvi_score DECIMAL(5, 2),
  pollution_level TEXT,
  image_url TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  triggered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  acknowledged_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create field teams table
CREATE TABLE public.field_teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'available',
  members TEXT[] DEFAULT ARRAY[]::TEXT[],
  current_location TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  specialization TEXT[],
  contact_phone TEXT,
  contact_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create dispatches table
CREATE TABLE public.dispatches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id UUID NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  team_id UUID REFERENCES public.field_teams(id) ON DELETE SET NULL,
  status public.dispatch_status NOT NULL DEFAULT 'pending',
  dispatched_at TIMESTAMP WITH TIME ZONE,
  arrived_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  on_site_images TEXT[],
  action_taken TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create notification preferences table
CREATE TABLE public.notification_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  email_enabled BOOLEAN NOT NULL DEFAULT true,
  push_enabled BOOLEAN NOT NULL DEFAULT true,
  sms_enabled BOOLEAN NOT NULL DEFAULT false,
  severity_threshold public.alert_severity NOT NULL DEFAULT 'medium',
  alert_types public.alert_type[] DEFAULT ARRAY['smoke', 'dust', 'gas', 'green_loss', 'pollution_spike', 'ndvi_drop', 'device_offline']::public.alert_type[],
  quiet_hours_start TIME,
  quiet_hours_end TIME,
  sectors TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create auto dispatch rules table
CREATE TABLE public.auto_dispatch_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT true,
  priority INTEGER NOT NULL DEFAULT 0,
  conditions JSONB NOT NULL DEFAULT '{}'::jsonb,
  alert_types public.alert_type[],
  min_severity public.alert_severity NOT NULL DEFAULT 'medium',
  sectors TEXT[],
  team_id UUID REFERENCES public.field_teams(id) ON DELETE CASCADE,
  auto_dispatch_enabled BOOLEAN NOT NULL DEFAULT true,
  notification_template TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.field_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dispatches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auto_dispatch_rules ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for alerts (public read, authenticated write)
CREATE POLICY "Anyone can view alerts"
  ON public.alerts FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create alerts"
  ON public.alerts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update alerts"
  ON public.alerts FOR UPDATE
  TO authenticated
  USING (true);

-- Create RLS policies for field teams
CREATE POLICY "Anyone can view field teams"
  ON public.field_teams FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage field teams"
  ON public.field_teams FOR ALL
  TO authenticated
  USING (true);

-- Create RLS policies for dispatches
CREATE POLICY "Anyone can view dispatches"
  ON public.dispatches FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage dispatches"
  ON public.dispatches FOR ALL
  TO authenticated
  USING (true);

-- Create RLS policies for notification preferences
CREATE POLICY "Users can view their own notification preferences"
  ON public.notification_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own notification preferences"
  ON public.notification_preferences FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Create RLS policies for auto dispatch rules
CREATE POLICY "Anyone can view auto dispatch rules"
  ON public.auto_dispatch_rules FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage auto dispatch rules"
  ON public.auto_dispatch_rules FOR ALL
  TO authenticated
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Create triggers for updated_at
CREATE TRIGGER update_alerts_updated_at
  BEFORE UPDATE ON public.alerts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_field_teams_updated_at
  BEFORE UPDATE ON public.field_teams
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_dispatches_updated_at
  BEFORE UPDATE ON public.dispatches
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_notification_preferences_updated_at
  BEFORE UPDATE ON public.notification_preferences
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_auto_dispatch_rules_updated_at
  BEFORE UPDATE ON public.auto_dispatch_rules
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_alerts_status ON public.alerts(status);
CREATE INDEX idx_alerts_severity ON public.alerts(severity);
CREATE INDEX idx_alerts_type ON public.alerts(type);
CREATE INDEX idx_alerts_triggered_at ON public.alerts(triggered_at DESC);
CREATE INDEX idx_dispatches_alert_id ON public.dispatches(alert_id);
CREATE INDEX idx_dispatches_team_id ON public.dispatches(team_id);
CREATE INDEX idx_dispatches_status ON public.dispatches(status);

-- Enable realtime for alerts table
ALTER PUBLICATION supabase_realtime ADD TABLE public.alerts;
ALTER PUBLICATION supabase_realtime ADD TABLE public.dispatches;