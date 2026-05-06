# Assignment 4(b) - Deploy Web App on AWS Elastic Beanstalk

## What is AWS Elastic Beanstalk?
AWS Elastic Beanstalk is a PaaS (Platform as a Service) that automatically
handles deployment, capacity provisioning, load balancing, and health monitoring.
You just upload your code and AWS does the rest.

---

## Pre-requisites
- AWS Account (free tier available at https://aws.amazon.com)
- Your web application code (Node.js / HTML / any supported platform)
- ZIP file of your project

---

## Step 1: Create AWS Account
1. Go to https://aws.amazon.com
2. Click "Create an AWS Account"
3. Fill in email, password, account name
4. Add payment details (for verification, free tier won't charge)
5. Verify identity via phone OTP
6. Select Basic (Free) support plan
7. Login to AWS Management Console

---

## Step 2: Prepare Your Application
For a Node.js app, your ZIP must contain:
```
myapp/
  |- index.js        (main server file)
  |- package.json    (dependencies)
  |- public/
       |- index.html
```

Make sure package.json has a start script:
```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

ZIP the entire project folder (not the folder itself, but its contents).

---

## Step 3: Open Elastic Beanstalk
1. In AWS Console, search for "Elastic Beanstalk"
2. Click "Create Application"

---

## Step 4: Configure the Application
Fill in:
- Application name: MyWADApp
- Platform: Node.js (or choose your platform)
- Platform branch: Node.js 18 running on 64bit Amazon Linux 2
- Application code: Upload your ZIP file

Click "Create Application"

---

## Step 5: Wait for Environment Creation
AWS will automatically:
- Launch an EC2 instance
- Install required platform
- Deploy your code
- Configure load balancer
- Set up health monitoring

This takes 2-5 minutes.

---

## Step 6: Access Your Deployed App
Once status shows "OK" (green):
- Click the URL provided (e.g. http://myapp.us-east-1.elasticbeanstalk.com)
- Your app is now live on the internet!

---

## Step 7: Update / Redeploy
To update your app:
1. Make changes to your code
2. ZIP the updated project
3. Go to Elastic Beanstalk > Your Environment
4. Click "Upload and Deploy"
5. Upload new ZIP → Deploy

---

## Step 8: Cleanup (Avoid Charges)
To avoid any charges after the lab:
1. Go to Elastic Beanstalk > Your Environment
2. Click Actions > Terminate Environment
3. Also delete the application if not needed

---

## AWS EC2 vs Elastic Beanstalk

| Feature | EC2 | Elastic Beanstalk |
|---------|-----|-------------------|
| Setup | Manual | Automatic |
| Control | Full control | Limited but easier |
| Scaling | Manual | Auto |
| Best for | Advanced users | Developers / beginners |

---

## Conclusion
AWS Elastic Beanstalk simplifies web app deployment. You focus on
writing code; AWS manages the infrastructure, scaling, and monitoring.
