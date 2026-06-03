const sequelize = require('../config/sequelize');
const { Contact, Inquiry } = require('../models');
const { BUSINESS_EMAIL } = require('../config/email');
const { sendContactNotification, canSendEmail } = require('../services/emailService');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

const pickExtra = (body) => {
  const extra = {};
  const keys = ['company', 'phone', 'country', 'product', 'orderType', 'quantity', 'market'];
  keys.forEach((k) => {
    if (body[k]) extra[k] = body[k];
  });
  return extra;
};

/**
 * POST /api/contact — public contact / quote form
 * 1. Sends email via SMTP or Web3Forms (no Gmail password needed for Web3Forms)
 * 2. Saves to contacts table (backup log)
 * 3. Creates CRM inquiry when product + orderType are provided
 */
exports.submitContact = catchAsync(async (req, res) => {
  const skipEmail = req.body.skipEmail === true || req.body.skipEmail === 'true';
  const useServerEmail = !skipEmail && canSendEmail();

  if (!skipEmail && !canSendEmail()) {
    throw new ApiError(
      503,
      `Email service is not configured. Add WEB3FORMS_ACCESS_KEY or SMTP_PASS in .env. Contact: ${BUSINESS_EMAIL}.`
    );
  }

  const { name, email, subject, message } = req.body;
  const extra = pickExtra(req.body);
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

  const result = await sequelize.transaction(async (transaction) => {
    const contact = await Contact.create(
      {
        name,
        email,
        subject,
        message,
        metadata: extra,
        ipAddress: ip,
        emailSent: false,
      },
      { transaction }
    );

    if (useServerEmail) {
      await sendContactNotification({ name, email, subject, message, extra });
    }

    contact.emailSent = skipEmail || useServerEmail;
    await contact.save({ transaction });

    let inquiry = null;
    if (extra.product && extra.orderType && extra.country) {
      inquiry = await Inquiry.create(
        {
          name,
          company: extra.company || '',
          email,
          phone: extra.phone || '',
          country: extra.country,
          product: extra.product,
          orderType: extra.orderType,
          quantity: extra.quantity || '',
          market: extra.market || '',
          message,
          ipAddress: ip,
          source: 'website',
        },
        { transaction }
      );
    }

    return { contact, inquiry };
  });

  res.status(201).json(
    new ApiResponse(201, 'Your message has been sent successfully. We will reply within 24 hours.', {
      id: result.contact.id,
      referenceNumber: String(result.contact.id).padStart(8, '0').slice(-8).toUpperCase(),
      inquiryId: result.inquiry?.id ?? null,
    })
  );
});
