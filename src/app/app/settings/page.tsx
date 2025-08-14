export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>

      {/* Profile Section */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6">Profile</h2>
        <form className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                defaultValue="Patrick"
                className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                defaultValue="Hulce"
                className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="email"
                id="email"
                name="email"
                defaultValue="patrick@example.com"
                className="flex-1 px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
              />
              <span className="text-sm text-green-600 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                verified
              </span>
            </div>
          </div>
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm"
          >
            Update Profile
          </button>
        </form>
      </div>

      {/* Reset Password Section */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6">Reset Password</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium mb-2">
              Current Password
            </label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
              placeholder="Enter your current password"
            />
          </div>
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium mb-2">
              New Password
            </label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
              placeholder="Enter your new password"
            />
          </div>
          <div>
            <label htmlFor="confirmNewPassword" className="block text-sm font-medium mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              id="confirmNewPassword"
              name="confirmNewPassword"
              className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
              placeholder="Confirm your new password"
            />
          </div>
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm"
          >
            Reset Password
          </button>
        </form>
      </div>

      {/* API Keys Section */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6">API Keys</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Existing Keys */}
          <div>
            <h3 className="font-medium mb-4">Existing Keys</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                <div>
                  <p className="font-medium text-sm">default-cli</p>
                  <p className="text-xs text-muted-foreground">Last used: 2 hours ago</p>
                </div>
                <button className="text-red-600 hover:text-red-700 text-sm transition-colors">
                  Delete
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                <div>
                  <p className="font-medium text-sm">datasets-svc</p>
                  <p className="text-xs text-muted-foreground">Last used: never</p>
                </div>
                <button className="text-red-600 hover:text-red-700 text-sm transition-colors">
                  Delete
                </button>
              </div>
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
                  type="text"
                  id="keyLabel"
                  name="keyLabel"
                  className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-colors"
                  placeholder="e.g., production-api"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Permissions</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-input focus:ring-primary" />
                    <span className="text-sm">Read</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-input focus:ring-primary" />
                    <span className="text-sm">Write</span>
                  </label>
                </div>
              </div>
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm"
              >
                ➕ Generate & Copy
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-card border border-red-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6 text-red-600">Danger Zone</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">Delete Account</h3>
            <p className="text-sm text-muted-foreground mb-4">
              This action cannot be undone. This will permanently delete your account and remove all
              your data.
            </p>
            <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors text-sm">
              🔥 Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
