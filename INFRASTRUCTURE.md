# AWS Amplify Setup Guide

This document provides a step-by-step guide to setting up AWS Amplify, configuring environment variables, enabling SSR logging, and setting up custom domains (with Route53, GoDaddy, or Cloudflare).

---

## How to Set Up Amplify

1. Open the AWS Amplify service:

   ```bash
   # Amplify Console for us-east-1
   https://us-east-1.console.aws.amazon.com/amplify/apps
   ```

2. Click on the **Create new app** button at the top-right corner.
3. Select the **GitHub** option under _Deploy your app_.
4. Allow permission to connect to your GitHub account.
5. Select the repository and branch you want to deploy.

   > **Note:** You can add multiple branches in a single application after deployment via _App Settings → Branch settings_. This allows representing dev and prod environments with separate or shared environment variables.

6. Configure app settings as required by your project.

   > **Note:** You can either add an `amplify.yml` file in your project root for a custom build or edit the default one in the App Settings tab.

   > **Note:** If your application contains private variables, Amplify only allows them if they are exported in the YAML file **before** your build command.

   > **Reference:** [Making environment variables accessible to server-side runtimes](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-environment-variables.html)

7. Click on **Save and deploy**.

---

## Setting Up Environment Variables

1. Go to the App Overview.
2. Click on the **Hosting** dropdown in the sidebar and select **Environment variables**.
3. Add your environment variables with the correct values and (optionally) assign them to specific branches.

---

## Adding SSR Logging

### If Role Already Exists

1. Go to the App Overview.
2. Navigate to **App Settings → IAM roles → Service role → Edit**.
3. Select the appropriate role for Amplify service logs, e.g., `amplify-service-role`.

### If Creating Role from Scratch

1. Open the IAM service:

   ```bash
   https://us-east-1.console.aws.amazon.com/iam/home?region=us-east-1#/roles
   ```

2. Click **Create role**.
3. Select **Custom trust policy** and paste the following policy:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Principal": {
           "Service": ["amplifybackend.amazonaws.com", "amplify.amazonaws.com"]
         },
         "Action": "sts:AssumeRole"
       }
     ]
   }
   ```

4. Click **Next**.
5. Select the `AmazonAPIGatewayPushToCloudWatchLogs` permission policy and continue.
6. Provide a proper role name and description.
7. Click **Create role**.
8. Follow the steps under _If Role Already Exists_ to assign this role to your Amplify app.

---

## Custom Domain Setup

Setting up a custom domain in Amplify varies depending on your domain provider. Amplify provides DNS records that you must add to your domain's DNS settings.

### Supported Providers

1. AWS Route53
2. GoDaddy
3. Cloudflare

### Steps to Add a Custom Domain

1. Go to the Amplify Application Overview.
2. Navigate to **Hosting → Custom domains**.
3. Select a domain:

   - If your domain is in Route53, it will be listed.
   - Otherwise, manually enter your domain (e.g., `example.com`, `coolexample.com`, `wowexample.com`).

   > **Note:** Do not include `http://` or `https://`.

4. Click **Configure domain**.
5. Choose subdomains if needed (e.g., `dev.example.com` → dev branch, `example.com` and `www.example.com` → main branch).
6. Select a custom SSL certificate if you have one in AWS Certificate Manager. Otherwise, choose **Amplify managed certificate**.
7. Click **Add domain**.
8. After a few minutes, Amplify will generate records you must add to your DNS provider:

   - **SSL Certificate Record**:

     ```text
     Type: CNAME
     HostName: _6a7884f567505a5a0982f44d51ebb92d.example.com
     Value: _a6ddb284c346526b9ebd759dce4454fe.xlfgrmvvlj.acm-validations.aws
     ```

   > **Note:** When adding this record, copy only the part before the domain name (e.g., `_6a7884f567505a5a0982f44d51ebb92d`). For the value, copy the entire string.

   - **Subdomain Routing Records**:

     ```text
     Type: ANAME
     HostName: example.com
     Value: d19w9agc6orf4p.cloudfront.net

     Type: CNAME
     HostName: www.example.com
     Value: d19w9agc6orf4p.cloudfront.net
     ```

   > **Note:** Some providers append a dot (`.`) at the end of the value. You may include or exclude it, it won't affect verification.

   > **Note:** `ANAME` is mainly used in Route53. Other providers may require using Alias/CNAME instead. GoDaddy neither allow root domain CNAME nor Alias records.

---

### Adding Records Based on Provider

1. **Route53**: AWS automatically sets up most records for you.
2. **Other Providers (except GoDaddy)**: If your provider does not support `ANAME`, check for `Alias` records. If neither Alias nor ANAME is available, use `CNAME` instead.
3. **GoDaddy**: GoDaddy does not support Alias records or root-level CNAME records (`@` or example.com). Instead, use **Forwarding**:

   - Steps:
     - Go to the GoDaddy domain overview page.
     - Open the **DNS** section.
     - In the **Forwarding** menu, choose **Add Forwarding**.
     - Select `http://` and enter the subdomain (e.g., `www.example.com`) as the forwarding destination.
     - Set the **Forward Type** to **Temporary (302)**.
     - Click **Save**.

   > **Reference:** [Updating DNS records for a domain managed by GoDaddy](https://docs.aws.amazon.com/amplify/latest/userguide/to-add-a-custom-domain-managed-by-godaddy.html)

---

This completes the Amplify setup, environment configuration, SSR logging, and custom domain integration for AWS, GoDaddy, and other domain providers.
