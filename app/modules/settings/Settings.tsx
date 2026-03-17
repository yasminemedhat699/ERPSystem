import { PageHeader } from '../../components/erp/PageHeader';
import { Card } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Switch } from '../../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Building, Users, Bell, Shield, Globe, Palette } from 'lucide-react';

export function Settings() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        subtitle="Manage your system preferences and configuration"
      />

      <Tabs defaultValue="company" className="w-full">
        <TabsList className="bg-muted/30 rounded-[12px] p-1">
          <TabsTrigger value="company" className="rounded-[10px] gap-2">
            <Building className="w-4 h-4" />
            Company
          </TabsTrigger>
          <TabsTrigger value="users" className="rounded-[10px] gap-2">
            <Users className="w-4 h-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-[10px] gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-[10px] gap-2">
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="company" className="mt-6">
          <Card className="p-6 rounded-[14px] border border-border/50">
            <h3 className="text-lg font-semibold mb-6">Company Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Company Name</label>
                <Input placeholder="Enterprise Solutions Inc." className="rounded-[12px]" defaultValue="Enterprise Solutions Inc." />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Legal Name</label>
                <Input placeholder="Enterprise Solutions Inc." className="rounded-[12px]" defaultValue="Enterprise Solutions Incorporated" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Tax ID</label>
                <Input placeholder="12-3456789" className="rounded-[12px]" defaultValue="12-3456789" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Industry</label>
                <Select defaultValue="technology">
                  <SelectTrigger className="rounded-[12px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="retail">Retail</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-muted-foreground mb-2 block">Address</label>
                <Input placeholder="123 Business St, Suite 100" className="rounded-[12px]" defaultValue="123 Business St, Suite 100" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">City</label>
                <Input placeholder="New York" className="rounded-[12px]" defaultValue="New York" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">State/Province</label>
                <Input placeholder="NY" className="rounded-[12px]" defaultValue="NY" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Postal Code</label>
                <Input placeholder="10001" className="rounded-[12px]" defaultValue="10001" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Country</label>
                <Select defaultValue="us">
                  <SelectTrigger className="rounded-[12px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button className="rounded-[12px]">Save Changes</Button>
              <Button variant="outline" className="rounded-[12px]">Cancel</Button>
            </div>
          </Card>

          <Card className="p-6 rounded-[14px] border border-border/50 mt-6">
            <h3 className="text-lg font-semibold mb-6">Regional Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Currency</label>
                <Select defaultValue="usd">
                  <SelectTrigger className="rounded-[12px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD - US Dollar</SelectItem>
                    <SelectItem value="eur">EUR - Euro</SelectItem>
                    <SelectItem value="gbp">GBP - British Pound</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Date Format</label>
                <Select defaultValue="mm-dd-yyyy">
                  <SelectTrigger className="rounded-[12px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mm-dd-yyyy">MM/DD/YYYY</SelectItem>
                    <SelectItem value="dd-mm-yyyy">DD/MM/YYYY</SelectItem>
                    <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Time Zone</label>
                <Select defaultValue="est">
                  <SelectTrigger className="rounded-[12px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="est">EST (UTC-5)</SelectItem>
                    <SelectItem value="pst">PST (UTC-8)</SelectItem>
                    <SelectItem value="gmt">GMT (UTC+0)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button className="mt-6 rounded-[12px]">Save Changes</Button>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card className="p-6 rounded-[14px] border border-border/50">
            <h3 className="text-lg font-semibold mb-6">User Management</h3>
            <p className="text-muted-foreground mb-4">Manage user accounts, roles, and permissions</p>
            <Button className="rounded-[12px]">Add New User</Button>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card className="p-6 rounded-[14px] border border-border/50">
            <h3 className="text-lg font-semibold mb-6">Notification Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Invoice Reminders</p>
                  <p className="text-sm text-muted-foreground">Get reminded about pending invoices</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Payment Alerts</p>
                  <p className="text-sm text-muted-foreground">Alerts for received payments</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Low Stock Alerts</p>
                  <p className="text-sm text-muted-foreground">Notifications for low inventory levels</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
            <Button className="mt-6 rounded-[12px]">Save Preferences</Button>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <Card className="p-6 rounded-[14px] border border-border/50">
            <h3 className="text-lg font-semibold mb-6">Security Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Session Timeout</p>
                  <p className="text-sm text-muted-foreground">Automatically log out after 30 minutes</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-[12px]">
                <div>
                  <p className="font-medium">Login Alerts</p>
                  <p className="text-sm text-muted-foreground">Notify on new login attempts</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
            <Button className="mt-6 rounded-[12px]">Save Settings</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
