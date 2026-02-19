// src/services/emailService.js
import emailjs from '@emailjs/browser'

// ─────────────────────────────────────────────
// Field label map  (canonical key → display label)
// ─────────────────────────────────────────────
const FIELD_LABELS = {
  from_name: 'Full Name',
  from_email: 'Email Address',
  phone: 'Phone Number',
  current_location: 'Current Location',
  country: 'Country of Residence',
  study_country: 'Study Destination',
  course: 'Preferred Course',
  university: 'Preferred University',
  funding_plan: 'Funding Plan',
  message: 'Message',
  questions: 'Additional Questions'
}

// ─────────────────────────────────────────────
// Section definitions (order matters)
// ─────────────────────────────────────────────
const SECTIONS = [
  {
    key: 'contact',
    emoji: '📞',
    title: 'Contact Details',
    fields: ['from_name', 'from_email', 'phone', 'current_location', 'country']
  },
  {
    key: 'academic',
    emoji: '🎓',
    title: 'Consultation / Application Details',
    fields: ['study_country', 'course', 'university', 'funding_plan']
  },
  {
    key: 'additional',
    emoji: '📝',
    title: 'Additional Information',
    fields: ['message', 'questions']
  }
]

// ─────────────────────────────────────────────
// Normalise raw form data → canonical field map
// Handles all field-name variants from every form
// ─────────────────────────────────────────────
function normalise (data) {
  return {
    from_name:
      data.from_name ||
      data.fullName ||
      [data.first_name, data.last_name].filter(Boolean).join(' ') ||
      undefined,

    from_email: data.from_email || data.email,
    phone: data.phone || data.phoneNumber,
    current_location: data.current_location || data.currentLocation,
    country: data.country,
    study_country: data.study_country || data.studyCountry || data.destination,
    course: data.course,
    university: data.university || data.universityInterest,
    funding_plan: data.funding_plan || data.fundingPlan,
    message: data.message,
    questions: data.questions
  }
}

// ─────────────────────────────────────────────
// Build the section-based HTML fragment
// Only filled fields are included.
// Styling is minimal — the EmailJS template owns the wrapper styling.
// ─────────────────────────────────────────────
function buildDynamicContent (data) {
  const normalised = normalise(data)

  // Filter to only filled values
  const filled = Object.fromEntries(
    Object.entries(normalised).filter(
      ([, v]) => v !== undefined && v !== null && String(v).trim() !== ''
    )
  )

  let html = ''

  SECTIONS.forEach(section => {
    // Only include fields that are both in this section AND have a value
    const rows = section.fields
      .filter(key => filled[key] !== undefined)
      .map(key => ({ label: FIELD_LABELS[key] || key, value: filled[key] }))

    if (rows.length === 0) return // skip empty sections entirely

    // Section header
    html += `
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
        <tr>
          <td style="
            background:#f0f4fb;
            border-left:4px solid #0047ab;
            padding:10px 16px;
            border-radius:0 6px 6px 0;
            font-size:14px;
            font-weight:bold;
            color:#0047ab;
            letter-spacing:0.5px;
          ">
            ${section.emoji}&nbsp;&nbsp;${section.title.toUpperCase()}
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0"
        style="margin-top:8px;border-collapse:collapse;">
    `

    rows.forEach(({ label, value }, i) => {
      const rowBg = i % 2 === 0 ? '#ffffff' : '#f9fafc'
      const safeValue = String(value).replace(/\n/g, '<br>')

      html += `
        <tr style="background:${rowBg};">
          <td style="
            padding:10px 14px;
            width:38%;
            font-size:13px;
            font-weight:bold;
            color:#555555;
            vertical-align:top;
            border-bottom:1px solid #eaecf0;
          ">${label}</td>
          <td style="
            padding:10px 14px;
            font-size:13px;
            color:#222222;
            vertical-align:top;
            border-bottom:1px solid #eaecf0;
          ">${safeValue}</td>
        </tr>
      `
    })

    html += `</table>`
  })

  return html
}

// ─────────────────────────────────────────────
// Universal email sender
// ─────────────────────────────────────────────

/**
 * @param {Object}  params
 * @param {string}  params.formType  - e.g. 'Study Abroad Enquiry'
 * @param {Object}  params.data      - Raw form data (any shape)
 * @param {string}  params.replyTo   - Reply-to email address
 */
export async function sendUniversalEmail ({
  formType = 'General Enquiry',
  data = {},
  replyTo = ''
}) {
  try {
    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_MASTER
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      throw new Error('EmailJS environment variables are missing.')
    }

    const templateParams = {
      // Used in the EmailJS template subject & header
      form_type: formType,

      from_name:
        data.from_name ||
        data.fullName ||
        [data.first_name, data.last_name].filter(Boolean).join(' ') ||
        'Website Visitor',

      // Injected into {{dynamic_content}} — section tables only, no wrapper HTML
      dynamic_content: buildDynamicContent(data),

      // Used in the footer
      time: new Date().toLocaleString('en-GB', {
        dateStyle: 'full',
        timeStyle: 'short'
      }),

      reply_to: replyTo || data.from_email || data.email || ''
    }

    const result = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      { publicKey: PUBLIC_KEY } // ✅ options object
    )

    return { success: true, result }
  } catch (error) {
    console.error('EmailJS error:', error)
    return { success: false, error: error.message || 'Failed to send email' }
  }
}
