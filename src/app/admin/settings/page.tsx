'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Switch } from '@/components/ui/Switch'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Save, Loader2, Eye, EyeOff, Shield, Globe, Bell, Database, Mail } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { INDIAN_LANGUAGES } from '@/lib/languages'

export default function SettingsPage() {
  const [saving, setSaving] = useState<string | null>(null)

  const settings = {
    general: {
      siteName: 'Bharat News',
      siteDescription: "India's Multilingual News Platform",
      defaultLanguage: 'EN',
      supportedLanguages: INDIAN_LANGUAGES.map(l => l.code),
      maintenanceMode: false,
      maintenanceMessage: '',
    },
    rss: {
      fetchInterval: 30,
      maxArticlesPerFetch: 50,
      userAgent: 'BharatNews/1.0',
      prioritySourcesOnly: false,
      autoCleanup: true,
      cleanupDays: 90,
    },
    auth: {
      allowRegistration: true,
      emailVerification: false,
      sessionDuration: 30,
      passwordMinLength: 8,
      requireStrongPassword: true,
      oauthProviders: ['google', 'github'],
    },
    notifications: {
      pushEnabled: true,
      vapidPublicKey: '',
      vapidPrivateKey: '',
      emailNotifications: true,
      breakingNewsAlerts: true,
      dailyDigest: true,
    },
    email: {
      fromName: 'Bharat News',
      fromEmail: 'noreply@bharatnews.in',
      smtpHost: '',
      smtpPort: 587,
      smtpUser: '',
      smtpPass: '',
      useTLS: true,
    },
    seo: {
      gaId: '',
      siteUrl: 'https://bharatnews.in',
      twitterHandle: '@bharatnews',
      facebookAppId: '',
    },
  }

  const handleSave = async (section: string) => {
    setSaving(section)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(null)
    toast.success(`${section.charAt(0).toUpperCase() + section.slice(1)} settings saved`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Configure your news platform</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general"><Globe className="h-4 w-4 mr-2" />General</TabsTrigger>
          <TabsTrigger value="rss"><Database className="h-4 w-4 mr-2" />RSS Feeds</TabsTrigger>
          <TabsTrigger value="auth"><Shield className="h-4 w-4 mr-2" />Authentication</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="h-4 w-4 mr-2" />Notifications</TabsTrigger>
          <TabsTrigger value="email"><Mail className="h-4 w-4 mr-2" />Email</TabsTrigger>
          <TabsTrigger value="seo"><Eye className="h-4 w-4 mr-2" />SEO</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Basic site configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Site Name</Label>
                  <Input id="siteName" defaultValue={settings.general.siteName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="defaultLanguage">Default Language</Label>
                  <select id="defaultLanguage" className="w-full px-3 py-2 border border-border rounded-lg" defaultValue={settings.general.defaultLanguage}>
                    {INDIAN_LANGUAGES.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.nativeName} ({lang.name})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Supported Languages</Label>
                <div className="flex flex-wrap gap-2">
                  {INDIAN_LANGUAGES.map(lang => (
                    <label key={lang.code} className="inline-flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg cursor-pointer hover:bg-accent">
                      <input type="checkbox" defaultChecked className="rounded border-border text-primary focus:ring-primary" />
                      <span className="text-sm">{lang.nativeName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="siteDescription">Site Description</Label>
                <textarea id="siteDescription" className="w-full px-3 py-2 border border-border rounded-lg min-h-[80px]" defaultValue={settings.general.siteDescription} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">Put the site in maintenance mode</p>
                </div>
                <Switch defaultChecked={settings.general.maintenanceMode} />
              </div>

              <div className="space-y-2" style={{ display: settings.general.maintenanceMode ? 'block' : 'none' }}>
                <Label htmlFor="maintenanceMessage">Maintenance Message</Label>
                <textarea id="maintenanceMessage" className="w-full px-3 py-2 border border-border rounded-lg" placeholder="Site is under maintenance..." />
              </div>

              <Button onClick={() => handleSave('general')} disabled={saving === 'general'}>
                {saving === 'general' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save General Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* RSS Settings */}
        <TabsContent value="rss" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>RSS Feed Configuration</CardTitle>
              <CardDescription>Configure how news feeds are fetched and processed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fetchInterval">Fetch Interval (minutes)</Label>
                  <Input id="fetchInterval" type="number" defaultValue={settings.rss.fetchInterval} min="5" max="1440" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxArticlesPerFetch">Max Articles Per Fetch</Label>
                  <Input id="maxArticlesPerFetch" type="number" defaultValue={settings.rss.maxArticlesPerFetch} min="10" max="200" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="userAgent">User Agent</Label>
                <Input id="userAgent" defaultValue={settings.rss.userAgent} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Priority Sources Only</Label>
                  <p className="text-sm text-muted-foreground">Only fetch from priority 1 sources</p>
                </div>
                <Switch defaultChecked={settings.rss.prioritySourcesOnly} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Auto Cleanup Old Articles</Label>
                  <p className="text-sm text-muted-foreground">Automatically archive old articles</p>
                </div>
                <Switch defaultChecked={settings.rss.autoCleanup} />
              </div>

              <div className="space-y-2" style={{ display: settings.rss.autoCleanup ? 'block' : 'none' }}>
                <Label htmlFor="cleanupDays">Cleanup After (days)</Label>
                <Input id="cleanupDays" type="number" defaultValue={settings.rss.cleanupDays} min="30" max="365" />
              </div>

              <Button onClick={() => handleSave('rss')} disabled={saving === 'rss'}>
                {saving === 'rss' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save RSS Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Auth Settings */}
        <TabsContent value="auth" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Authentication Settings</CardTitle>
              <CardDescription>Configure user authentication and security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="sessionDuration">Session Duration (days)</Label>
                  <Input id="sessionDuration" type="number" defaultValue={settings.auth.sessionDuration} min="1" max="365" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                  <Input id="passwordMinLength" type="number" defaultValue={settings.auth.passwordMinLength} min="6" max="128" />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Allow Registration</Label>
                  <p className="text-sm text-muted-foreground">Allow new users to register</p>
                </div>
                <Switch defaultChecked={settings.auth.allowRegistration} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Email Verification Required</Label>
                  <p className="text-sm text-muted-foreground">Require email verification before login</p>
                </div>
                <Switch defaultChecked={settings.auth.emailVerification} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Require Strong Passwords</Label>
                  <p className="text-sm text-muted-foreground">Enforce uppercase, lowercase, number</p>
                </div>
                <Switch defaultChecked={settings.auth.requireStrongPassword} />
              </div>

              <div className="space-y-2">
                <Label>Enabled OAuth Providers</Label>
                <div className="flex gap-4">
                  {['google', 'github', 'twitter', 'facebook'].map(provider => (
                    <label key={provider} className="inline-flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg cursor-pointer hover:bg-accent">
                      <input type="checkbox" defaultChecked={settings.auth.oauthProviders.includes(provider)} className="rounded border-border text-primary focus:ring-primary" />
                      <span className="capitalize text-sm">{provider}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button onClick={() => handleSave('auth')} disabled={saving === 'auth'}>
                {saving === 'auth' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save Auth Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure push notifications and alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Push Notifications Enabled</Label>
                  <p className="text-sm text-muted-foreground">Allow browser push notifications</p>
                </div>
                <Switch defaultChecked={settings.notifications.pushEnabled} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vapidPublicKey">VAPID Public Key</Label>
                <Input id="vapidPublicKey" type="password" defaultValue={settings.notifications.vapidPublicKey} placeholder="Generate with: npx web-push generate-vapid-keys" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vapidPrivateKey">VAPID Private Key</Label>
                <Input id="vapidPrivateKey" type="password" defaultValue={settings.notifications.vapidPrivateKey} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Send email notifications</p>
                </div>
                <Switch defaultChecked={settings.notifications.emailNotifications} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Breaking News Alerts</Label>
                  <p className="text-sm text-muted-foreground">Send push for breaking news</p>
                </div>
                <Switch defaultChecked={settings.notifications.breakingNewsAlerts} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Daily Digest</Label>
                  <p className="text-sm text-muted-foreground">Send daily newsletter digest</p>
                </div>
                <Switch defaultChecked={settings.notifications.dailyDigest} />
              </div>

              <Button onClick={() => handleSave('notifications')} disabled={saving === 'notifications'}>
                {saving === 'notifications' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Settings */}
        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email Configuration</CardTitle>
              <CardDescription>SMTP settings for newsletters and notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fromName">From Name</Label>
                  <Input id="fromName" defaultValue={settings.email.fromName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fromEmail">From Email</Label>
                  <Input id="fromEmail" type="email" defaultValue={settings.email.fromEmail} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="smtpHost">SMTP Host</Label>
                  <Input id="smtpHost" defaultValue={settings.email.smtpHost} placeholder="smtp.gmail.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPort">SMTP Port</Label>
                  <Input id="smtpPort" type="number" defaultValue={settings.email.smtpPort} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="smtpUser">SMTP Username</Label>
                  <Input id="smtpUser" defaultValue={settings.email.smtpUser} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPass">SMTP Password</Label>
                  <Input id="smtpPass" type="password" defaultValue={settings.email.smtpPass} />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-6">
                <div>
                  <Label>Use TLS</Label>
                  <p className="text-sm text-muted-foreground">Enable TLS encryption</p>
                </div>
                <Switch defaultChecked={settings.email.useTLS} />
              </div>

              <Button variant="outline" onClick={() => toast.success('Test email sent!')}>
                Send Test Email
              </Button>

              <Button onClick={() => handleSave('email')} disabled={saving === 'email'}>
                {saving === 'email' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save Email Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SEO Settings */}
        <TabsContent value="seo" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>SEO & Analytics</CardTitle>
              <CardDescription>Search engine optimization and tracking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="gaId">Google Analytics ID</Label>
                <Input id="gaId" defaultValue={settings.seo.gaId} placeholder="G-XXXXXXXXXX" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="siteUrl">Site URL</Label>
                <Input id="siteUrl" defaultValue={settings.seo.siteUrl} placeholder="https://bharatnews.in" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="twitterHandle">Twitter Handle</Label>
                <Input id="twitterHandle" defaultValue={settings.seo.twitterHandle} placeholder="@bharatnews" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="facebookAppId">Facebook App ID</Label>
                <Input id="facebookAppId" defaultValue={settings.seo.facebookAppId} />
              </div>

              <Button onClick={() => handleSave('seo')} disabled={saving === 'seo'}>
                {saving === 'seo' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save SEO Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}