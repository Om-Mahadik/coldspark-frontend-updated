import cron from "node-cron";
import Campaign from "../models/Campaign.js";
import Lead from "../models/Lead.js";
import EmailLog from "../models/EmailLog.js";
import sendEmail from "../utils/sendEmail.js";

cron.schedule("* * * * *", async () => {
  console.log("⏱ Running email scheduler");

  const now = new Date();
  const todayDay = now.toLocaleString("en-US", { weekday: "short" });

  const campaigns = await Campaign.find({ status: "Active" });

  for (const campaign of campaigns) {
    const { schedule, settings } = campaign;
    if (!schedule) continue;

    if (
      now < new Date(schedule.startDate) ||
      now > new Date(schedule.endDate)
    ) continue;

    if (!schedule.daysOfWeek.includes(todayDay)) continue;

    const currentTime = now.toTimeString().slice(0, 5);
    if (
      currentTime < schedule.startTime ||
      currentTime > schedule.endTime
    ) continue;

    const sentToday = await EmailLog.countDocuments({
      campaignId: campaign._id,
      sentAt: { $gte: new Date().setHours(0, 0, 0, 0) },
    });

    if (sentToday >= settings.dailyLimit) continue;

    const lead = await Lead.findOne({
      campaignId: campaign._id,
      status: "pending",
    });

    if (!lead) continue;

    try {
      await sendEmail(campaign, lead);

      await EmailLog.create({
        campaignId: campaign._id,
        leadId: lead._id,
        status: "sent",
        sentAt: new Date(),
      });

      lead.status = "contacted";
      await lead.save();
    } catch (err) {
      await EmailLog.create({
        campaignId: campaign._id,
        leadId: lead._id,
        status: "failed",
        error: err.message,
      });
    }
  }
});
