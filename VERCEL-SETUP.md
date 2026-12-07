# Vercel setup checklist

Open your project in Vercel, then **Settings > Environment Variables**. For each row click **Add**, type the
**Key** and **Value**, keep **Production, Preview and Development** ticked, and **Save**.

| Key | Value |
|---|---|
| `SUPABASE_URL` | Supabase > Project Settings > Data API > Project URL (looks like `https://abcd.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase > Project Settings > API Keys > the **service_role / secret** key (NOT anon / publishable) |
| `SUPABASE_BUCKET` | `salary-sheets` |
| `DRIVE_ROOT_FOLDER_ID` | `1EB0ouwkdXeLOrcKgHGtyg02eYqm2bdKy` (the part of your Drive folder link after `/folders/`) |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | The **entire contents** of the service-account `.json` key file (open it in Notepad, select all, copy, paste; starts with `{` and ends with `}`) |

Rules: no quotes around values, no spaces before or after.

**`SUPABASE_URL` must be the Project URL**, like `https://abcdxyz.supabase.co`: not the browser address of the Supabase
dashboard (`supabase.com/dashboard/...`), not the database connection string, not the project name. Find it under
Supabase > Project Settings > Data API. (The app fixes a missing `https://`, a trailing `/` or `/rest/v1/` for you.)

**Free Supabase projects pause after about a week without activity.** If the dashboard says it "could not connect to Supabase",
open supabase.com > your project: if it says *Paused*, click **Restore project** and wait a minute or two.

## Then, once:
1. **Share the Drive folder with the service account**: in Google Drive right-click the folder > Share > add the
   `client_email` from the JSON file (looks like `name@project.iam.gserviceaccount.com`) as **Viewer**.
2. In Vercel open **Deployments**, click the three dots on the latest deployment, choose **Redeploy**.
   (Changed variables only take effect after a redeploy.)
3. Open the dashboard and press **Refresh**.

## Check your settings
Add `DEBUG_HEALTH` = `true`, redeploy, and open `https://YOUR-APP.vercel.app/api/health`.
Every line should say `true`, and it shows which e-mail to share the Drive folder with.
Remove `DEBUG_HEALTH` afterwards.

## Without Google Drive
Google Drive is optional. If you only use the **Upload sheet** button, you need just the three `SUPABASE_` variables.
