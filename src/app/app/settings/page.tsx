export default function Settings() {
  // Placeholder data
  const apiKeys = [
    {
      id: '1',
      label: 'default-cli',
      lastUsed: '2 hours ago',
      permissions: ['read', 'write'],
      created: '2025-01-01'
    },
    {
      id: '2',
      label: 'datasets-service',
      lastUsed: 'never',
      permissions: ['read'],
      created: '2025-01-10'
    },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      {/* Profile Section */}
      <section className="bg-card border border-border rounded-lg p-6">
        <div className="border-b border-border pb-4 mb-6">
          <h2 className="text-xl font-semibold mb-1">Profile</h2>
          <p className="text-sm text-muted-foreground">Update your personal information.</p>
        </div>

        <form className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                defaultValue="Patrick"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                defaultValue="Hulce"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <div className="flex items-center space-x-2">
              <input
                id="email"
                type="email"
                defaultValue="patrick@example.com"
                disabled
                className="flex-1 px-3 py-2 border border-border rounded-lg bg-muted text-sm text-muted-foreground cursor-not-allowed"
              />
              <span className="text-green-600 text-sm flex items-center space-x-1">
                <span>✓</span>
                <span>verified</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Contact support to change your email address.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </section>

      {/* Password Section */}
      <section className="bg-card border border-border rounded-lg p-6">
        <div className="border-b border-border pb-4 mb-6">
          <h2 className="text-xl font-semibold mb-1">Password</h2>
          <p className="text-sm text-muted-foreground">Change your account password.</p>
        </div>

        <form className="space-y-4 max-w-md">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium mb-2">
              Current Password
            </label>
            <input
              id="currentPassword"
              type="password"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium mb-2">
              New Password
            </label>
            <input
              id="newPassword"
              type="password"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="confirmNewPassword" className="block text-sm font-medium mb-2">
              Confirm New Password
            </label>
            <input
              id="confirmNewPassword"
              type="password"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Reset Password
          </button>
        </form>
      </section>

      {/* API Keys Section */}
      <section className="bg-card border border-border rounded-lg p-6">
        <div className="border-b border-border pb-4 mb-6">
          <h2 className="text-xl font-semibold mb-1">API Keys</h2>
          <p className="text-sm text-muted-foreground">Manage API keys for programmatic access.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Existing Keys */}
          <div>
            <h3 className="font-medium mb-4">Existing Keys</h3>
            <div className="space-y-3">
              {apiKeys.map((key) => (
                <div key={key.id} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium text-sm">{key.label}</h4>
                      <p className="text-xs text-muted-foreground">
                        Last used: {key.lastUsed}
                      </p>
                    </div>
                    <button className="text-destructive hover:text-destructive/80 text-xs">
                      Delete
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {key.permissions.map((perm) => (
                      <span
                        key={perm}
                        className="text-xs bg-muted px-2 py-1 rounded-full"
                      >
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Create New Key */}
          <div>
            <h3 className="font-medium mb-4">Create New Key</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="keyLabel" className="block text-sm font-medium mb-2">
                  Label
                </label>
                <input
                  id="keyLabel"
                  type="text"
                  placeholder="e.g., production-server"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Permissions</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-sm">Read</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-sm">Write</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                ➕ Generate & Copy
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="bg-card border border-destructive rounded-lg p-6">
        <div className="border-b border-destructive pb-4 mb-6">
          <h2 className="text-xl font-semibold mb-1 text-destructive">Danger Zone</h2>
          <p className="text-sm text-muted-foreground">
            Irreversible actions that will permanently affect your account.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-destructive">Delete Account</h3>
              <p className="text-sm text-muted-foreground">
                Permanently delete your account and all associated data. This action cannot be undone.
              </p>
            </div>
            <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-destructive/90 transition-colors">
              🔥 Delete Account
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
