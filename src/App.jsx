import { useEffect, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import "tinymce/tinymce";
import "tinymce/icons/default";
import "tinymce/models/dom";
import "tinymce/themes/silver";
import "tinymce/plugins/advlist";
import "tinymce/plugins/autolink";
import "tinymce/plugins/code";
import "tinymce/plugins/fullscreen";
import "tinymce/plugins/image";
import "tinymce/plugins/link";
import "tinymce/plugins/lists";
import "tinymce/plugins/media";
import "tinymce/plugins/preview";
import "tinymce/plugins/table";
import "tinymce/plugins/wordcount";
import "tinymce/skins/ui/oxide/skin.min.css";
import "tinymce/skins/ui/oxide/content.min.css";
import "tinymce/skins/content/default/content.min.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://server.alnawrasplus.com/api/v1";

const emptyService = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: "",
  metaTitle: "",
  metaDescription: "",
  keywords: "",
  benefits: "",
  status: "published",
};

const emptyBlog = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: "",
  metaTitle: "",
  metaDescription: "",
  keywords: "",
  status: "published",
};

const emptyUser = {
  name: "",
  email: "",
  password: "",
  role: "admin",
  status: "active",
};

const resourceMeta = {
  services: {
    label: "Services",
    singular: "Service",
    title: "Services List",
    subtitle: "Manage all cleaning services and service page SEO content",
    addLabel: "Add New Service",
  },
  blogs: {
    label: "Blogs",
    singular: "Blog",
    title: "Blogs List",
    subtitle: "Manage cleaning blog posts and article SEO content",
    addLabel: "Add New Blog",
  },
  users: {
    label: "Users",
    singular: "User",
    title: "Users List",
    subtitle: "Manage admin users and access status",
    addLabel: "Add New User",
  },
};

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed: ${response.status}`);
  }
  return payload.data;
}

function toFormValues(item, fallback) {
  return {
    ...fallback,
    ...item,
    keywords: Array.isArray(item?.keywords)
      ? item.keywords.join(", ")
      : item?.keywords || "",
    benefits: Array.isArray(item?.benefits)
      ? item.benefits.join("\n")
      : item?.benefits || "",
    password: "",
  };
}

const titleCase = (value = "") =>
  value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

function buildServicePattern(form) {
  const serviceTitle =
    form.title?.trim() || "Professional Cleaning Service Kuwait";
  const primaryKeyword =
    String(form.keywords || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)[0] || serviceTitle;
  const keywordTitle = titleCase(primaryKeyword);
  const serviceLabel = serviceTitle
    .replace(/\s+in kuwait$/i, "")
    .replace(/\s+kuwait$/i, "");
  const shortService = serviceLabel || keywordTitle;
  const metaTitle = `${keywordTitle} | Al Nawras Plus Cleaning Services`;
  const metaDescription = `Book ${primaryKeyword} with Al Nawras Plus. Original, reliable cleaning for homes, apartments, villas, and offices across Kuwait governorates.`;
  const excerpt =
    form.excerpt?.trim() ||
    `Al Nawras Plus provides ${primaryKeyword} for homes, apartments, villas, offices, and commercial spaces across Kuwait with trained cleaners and clear booking.`;
  const keywords =
    form.keywords?.trim() ||
    `${primaryKeyword}, ${shortService.toLowerCase()} services kuwait, professional cleaning company kuwait`;
  const benefits = [
    `Professional ${shortService.toLowerCase()} for Kuwait homes and offices`,
    "Trained team with careful inspection before cleaning starts",
    "Safe cleaning products suitable for family and workplace spaces",
    "Available across Al Asimah, Hawalli, Farwaniya, Ahmadi, Jahra, and Mubarak Al-Kabeer",
    "Clear WhatsApp booking with practical timing and transparent scope",
    "Short paragraphs, useful answers, and SEO-friendly service information",
  ].join("\n");

  const content = `
<div class="service-pattern">
  <section class="service-section">
    <p class="service-eyebrow">Why Choose Us</p>
    <h2>${keywordTitle} built for Kuwait spaces</h2>
    <p>${excerpt}</p>
    <div class="service-card-grid">
      <article><span>01</span><h3>Detailed inspection</h3><p>We check the space, surface condition, stains, dust level, and access before starting, so the cleaning method matches the real job.</p></article>
      <article><span>02</span><h3>Safe cleaning process</h3><p>Our team uses practical cleaning products and controlled methods designed for family homes, apartments, offices, and commercial areas.</p></article>
      <article><span>03</span><h3>Reliable timing</h3><p>Bookings are arranged clearly through phone or WhatsApp, with service available across Kuwait governorates.</p></article>
      <article><span>04</span><h3>Local team</h3><p>You work with a Kuwait-based cleaning team that understands local dust, traffic, humidity, and daily cleaning needs.</p></article>
      <article><span>05</span><h3>Clear service scope</h3><p>Before work begins, we explain what is included, what needs special care, and how long the service is expected to take.</p></article>
      <article><span>06</span><h3>Fresh final result</h3><p>The goal is not only a clean look, but a fresher, healthier, and more comfortable space after the service is complete.</p></article>
    </div>
  </section>

  <section class="service-section service-dark">
    <p class="service-eyebrow">How It Works</p>
    <h2>Our ${shortService.toLowerCase()} process</h2>
    <div class="service-steps">
      <article><span>01</span><h3>Request a quote</h3><p>Send your location, photos if needed, and the service details through WhatsApp or the booking form.</p></article>
      <article><span>02</span><h3>Confirm scope</h3><p>We review the size, condition, timing, and any special instructions before confirming the visit.</p></article>
      <article><span>03</span><h3>Prepare the area</h3><p>The team arrives with the required tools and prepares the work area carefully.</p></article>
      <article><span>04</span><h3>Complete cleaning</h3><p>The service is performed step by step, with attention to corners, high-touch points, visible dirt, and detailed finishing.</p></article>
      <article><span>05</span><h3>Final check</h3><p>We review the completed work and make sure the area is ready to use again.</p></article>
    </div>
  </section>

  <section class="service-section">
    <p class="service-eyebrow">What We Clean</p>
    <h2>${shortService} for different property types</h2>
    <p>People searching for ${primaryKeyword} usually want a service that is fast to book, careful inside the property, and clear about what is included. Al Nawras Plus keeps the process simple and practical.</p>
    <div class="service-tags">
      <span>Homes</span><span>Apartments</span><span>Villas</span><span>Offices</span><span>Shops</span><span>Buildings</span>
    </div>
  </section>

  <section class="service-section service-benefits">
    <div>
      <p class="service-eyebrow">Why It Matters</p>
      <h2>A cleaner space supports comfort, hygiene, and daily use</h2>
      <p>Regular professional cleaning helps reduce dust build-up, removes visible dirt, improves presentation, and supports a more comfortable indoor environment. It is especially useful in Kuwait, where dust and busy routines make routine cleaning harder to maintain.</p>
    </div>
    <aside>
      <strong>6 Governorates</strong>
      <p>Available across Kuwait</p>
      <ul>
        <li>Homes and apartments</li>
        <li>Villas and buildings</li>
        <li>Offices and commercial spaces</li>
      </ul>
    </aside>
  </section>

  <section class="service-section service-areas">
    <div>
      <h2>Available service areas</h2>
      <ul>
        <li>Al Asimah / Capital Governorate</li>
        <li>Hawalli Governorate</li>
        <li>Farwaniya Governorate</li>
        <li>Ahmadi Governorate</li>
        <li>Jahra Governorate</li>
        <li>Mubarak Al-Kabeer Governorate</li>
      </ul>
    </div>
    <div>
      <h2>Related searches</h2>
      <ul>
        <li>${keywordTitle}</li>
        <li>${shortService} Services Kuwait</li>
        <li>Professional ${shortService} Kuwait</li>
        <li>Cleaning Company Kuwait</li>
        <li>Book ${shortService} Near Me</li>
      </ul>
    </div>
  </section>

  <section class="service-section service-difference">
    <p class="service-eyebrow">What Makes Us Different</p>
    <h2>Not just another cleaning number</h2>
    <p>Customers booking ${primaryKeyword} want useful answers, honest scope, and a cleaning team that respects the property. This page is written to answer those questions clearly while keeping the main keyword natural.</p>
    <div class="service-diff-grid">
      <article><span>01</span><h3>Local team</h3><p>You reach a Kuwait-based cleaning team, not a generic call centre.</p></article>
      <article><span>02</span><h3>Clear communication</h3><p>Booking details, timing, and service scope are confirmed before arrival.</p></article>
      <article><span>03</span><h3>Practical pricing</h3><p>The quote depends on size, condition, and requirements, so there are fewer surprises.</p></article>
      <article><span>04</span><h3>Quality check</h3><p>After cleaning, the team reviews the finished area and handles visible concerns.</p></article>
    </div>
  </section>

  <section class="service-section">
    <p class="service-eyebrow">Pricing & Booking</p>
    <h2>What to expect before we arrive</h2>
    <p>Price depends on property type, service scope, and condition. Send the details on WhatsApp and the team will confirm what is included before the visit.</p>
    <div class="service-booking">
      <article><span>Step 1</span><h3>Send details</h3><p>Share the service type, area, photos if useful, and your Kuwait location.</p></article>
      <article><span>Step 2</span><h3>Get a quote</h3><p>We confirm the scope, timing, and estimated price before booking.</p></article>
      <article><span>Step 3</span><h3>Book a slot</h3><p>Choose a convenient appointment, including same-day options when available.</p></article>
    </div>
  </section>

  <section class="service-section service-testimonials">
    <p class="service-eyebrow">From Recent Customers</p>
    <h2>What people notice most</h2>
    <div class="service-testimonial-grid">
      <article><div>★★★★★</div><p>"The team arrived on time, explained the work, and left the space fresh and ready to use."</p><strong>Fatima A.</strong><span>Hawalli</span></article>
      <article><div>★★★★★</div><p>"Easy WhatsApp booking and clear price before the service started."</p><strong>Yousef M.</strong><span>Farwaniya</span></article>
      <article><div>★★★★★</div><p>"Professional cleaners, careful inside the property, and a better result than our regular routine."</p><strong>Sara K.</strong><span>Al Asimah</span></article>
    </div>
  </section>

  <section class="service-section">
    <p class="service-eyebrow">Common Questions</p>
    <h2>Before you book</h2>
    <h3>How do I book ${primaryKeyword}?</h3>
    <p>You can contact Al Nawras Plus by phone or WhatsApp, share the property type and location, and confirm the best appointment time.</p>
    <h3>Do you cover my area in Kuwait?</h3>
    <p>Yes. Service is available across the main Kuwait governorates, including Al Asimah, Hawalli, Farwaniya, Ahmadi, Jahra, and Mubarak Al-Kabeer.</p>
    <h3>How is the price confirmed?</h3>
    <p>Pricing depends on the property size, service scope, condition, and any special requirements. The team confirms the scope before the visit.</p>
  </section>
</div>`.trim();

  return {
    ...form,
    excerpt,
    content,
    metaTitle,
    metaDescription,
    keywords,
    benefits,
  };
}

function Field({
  label,
  name,
  value,
  onChange,
  textarea = false,
  type = "text",
}) {
  const className =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#13233b] outline-none transition focus:border-[#5a4cf0] focus:ring-4 focus:ring-[#5a4cf0]/10";

  return (
    <label className="block text-sm font-black text-[#0d274d]">
      {label}
      {textarea ? (
        <textarea
          className={`${className} min-h-28 resize-y`}
          name={name}
          onChange={onChange}
          value={value || ""}
        />
      ) : (
        <input
          className={className}
          name={name}
          onChange={onChange}
          type={type}
          value={value || ""}
        />
      )}
    </label>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <label className="block text-sm font-black text-[#0d274d]">
      {label}
      <select
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#5a4cf0] focus:ring-4 focus:ring-[#5a4cf0]/10"
        name={name}
        onChange={onChange}
        value={value}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function RichContentEditor({ label, name, value, onChange }) {
  const handleEditorChange = (content) => {
    onChange({
      target: {
        name,
        value: content,
      },
    });
  };

  return (
    <div className="block text-sm font-black text-[#0d274d]">
      <span>{label}</span>
      <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Editor
          init={{
            branding: false,
            content_css: false,
            content_style:
              "body{font-family:Arial,Helvetica,sans-serif;color:#13233b;font-size:15px;line-height:1.75;padding:12px;} h1,h2,h3{color:#0d274d;line-height:1.25;} img,iframe{max-width:100%;}",
            height: 360,
            menubar: false,
            plugins:
              "advlist autolink lists link image media table code preview fullscreen wordcount",
            promotion: false,
            skin: false,
            toolbar:
              "undo redo | blocks | bold italic underline strikethrough | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | table link image media | removeformat code preview fullscreen",
          }}
          onEditorChange={handleEditorChange}
          value={value || ""}
        />
      </div>
    </div>
  );
}

function LoginPanel({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState(emptyUser);
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");

  const update = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const updateRegister = (event) =>
    setRegisterForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const submit = async (event) => {
    event.preventDefault();
    setMessage("Signing in...");
    try {
      const data = await apiRequest("/users/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      localStorage.setItem("nawras_admin_token", data.token);
      localStorage.setItem("nawras_admin_user", JSON.stringify(data.user));
      onLogin(data.user);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const createFirstAdmin = async (event) => {
    event.preventDefault();
    setMessage("Creating admin user...");
    try {
      await apiRequest("/users", {
        method: "POST",
        body: JSON.stringify({
          ...registerForm,
          role: "admin",
          status: "active",
        }),
      });
      setForm({ email: registerForm.email, password: registerForm.password });
      setRegisterForm(emptyUser);
      setMode("login");
      setMessage("Admin created. You can login now.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#0d274d] px-5">
      <form
        className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-8 shadow-[0_24px_70px_rgba(0,0,0,.28)]"
        onSubmit={mode === "login" ? submit : createFirstAdmin}
      >
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#1d6a29]">
          Nawras Admin
        </p>
        <h1 className="mt-3 text-3xl font-black text-[#0d274d]">
          {mode === "login" ? "Login" : "Create First Admin"}
        </h1>
        <p className="mt-3 text-sm font-bold leading-7 text-[#607086]">
          {mode === "login"
            ? "Sign in to manage services, blog posts, and admin users."
            : "Create the first admin user, then sign in with that account."}
        </p>
        {mode === "login" ? (
          <div className="mt-7 grid gap-5">
            <Field
              label="Email"
              name="email"
              onChange={update}
              type="email"
              value={form.email}
            />
            <Field
              label="Password"
              name="password"
              onChange={update}
              type="password"
              value={form.password}
            />
          </div>
        ) : (
          <div className="mt-7 grid gap-5">
            <Field
              label="Name"
              name="name"
              onChange={updateRegister}
              value={registerForm.name}
            />
            <Field
              label="Email"
              name="email"
              onChange={updateRegister}
              type="email"
              value={registerForm.email}
            />
            <Field
              label="Password"
              name="password"
              onChange={updateRegister}
              type="password"
              value={registerForm.password}
            />
          </div>
        )}
        <button
          className="mt-7 h-12 w-full rounded-xl bg-[#5a4cf0] px-6 text-sm font-black text-white"
          type="submit"
        >
          {mode === "login" ? "Login" : "Create Admin"}
        </button>
        <button
          className="mt-3 h-11 w-full rounded-xl border border-slate-200 px-6 text-sm font-black text-[#0d274d]"
          onClick={() => {
            setMessage("");
            setMode((current) => (current === "login" ? "register" : "login"));
          }}
          type="button"
        >
          {mode === "login" ? "Create first admin" : "Back to login"}
        </button>
        {message ? (
          <p className="mt-4 text-sm font-black text-[#c72424]">{message}</p>
        ) : null}
      </form>
    </main>
  );
}

function Sidebar({ activeTab, counts, setTab, user }) {
  const items = [
    ["services", "Services", "S"],
    ["blogs", "Blogs", "B"],
    ["users", "Users", "U"],
  ];

  return (
    <aside className="fixed inset-y-4 left-4 z-20 hidden w-[260px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,.08)] lg:flex">
      <div className="flex items-center gap-3 border-b border-slate-100 p-4">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-[#fff7db] text-sm font-black text-[#0d274d]">
          N
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-sm font-black text-[#111827]">
            Al Nawras Plus
          </h2>
          <p className="text-xs font-bold text-[#7b8aa2]">Control Panel</p>
        </div>
        <button
          className="ml-auto grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-sm font-black text-[#64748b]"
          title="Collapse"
          type="button"
        >
          ||
        </button>
      </div>

      <div className="border-b border-slate-100 p-4">
        <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 px-3 text-sm font-bold text-[#8a9ab3]">
          <span>Search Menu...</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-5">
        <div className="grid gap-2">
          <button
            className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold text-[#475569]"
            type="button"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-xs">
              O
            </span>
            Overview
          </button>
          {items.map(([id, label, icon]) => (
            <button
              className={`flex h-12 items-center gap-3 rounded-xl px-3 text-left text-sm font-bold transition ${
                activeTab === id
                  ? "bg-[#eef0ff] text-[#5a4cf0] ring-1 ring-[#d8dcff]"
                  : "text-[#475569] hover:bg-slate-50"
              }`}
              key={id}
              onClick={() => setTab(id)}
              type="button"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-xs">
                {icon}
              </span>
              <span>{label}</span>
              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs text-[#64748b]">
                {counts[id] || 0}
              </span>
            </button>
          ))}
        </div>
      </nav>

      <div className="border-t border-slate-100 p-4">
        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-xs font-bold text-[#8a9ab3]">Signed in as</p>
          <p className="mt-1 truncate text-sm font-black text-[#0f172a]">
            {user?.name || user?.email}
          </p>
        </div>
      </div>
    </aside>
  );
}

function MobileTabs({ activeTab, counts, setTab }) {
  return (
    <div className="mb-5 grid gap-2 rounded-2xl border border-slate-200 bg-white p-2 lg:hidden">
      {Object.entries(resourceMeta).map(([id, item]) => (
        <button
          className={`flex h-11 items-center justify-between rounded-xl px-4 text-sm font-black ${
            activeTab === id ? "bg-[#5a4cf0] text-white" : "text-[#0d274d]"
          }`}
          key={id}
          onClick={() => setTab(id)}
          type="button"
        >
          {item.label}
          <span>{counts[id] || 0}</span>
        </button>
      ))}
    </div>
  );
}

function StatusBadge({ value }) {
  const active = value === "published" || value === "active";
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${
        active ? "bg-[#eaf9ef] text-[#16813a]" : "bg-[#fff7db] text-[#9a6500]"
      }`}
    >
      {value || "N/A"}
    </span>
  );
}

function ResourceTable({ type, items, onEdit, onDelete }) {
  const isUsers = type === "users";

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead className="bg-[#fbfcff]">
          <tr className="border-b border-slate-100 text-xs font-black uppercase tracking-[0.16em] text-[#667893]">
            <th className="px-6 py-5">
              {isUsers ? "User Details" : "Content Details"}
            </th>
            <th className="px-6 py-5">{isUsers ? "Role" : "Slug"}</th>
            <th className="px-6 py-5">Status</th>
            <th className="px-6 py-5 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length ? (
            items.map((item) => (
              <tr
                className="border-b border-slate-100 last:border-0"
                key={`${type}-${item.id}`}
              >
                <td className="px-6 py-5">
                  <h3 className="text-sm font-black text-[#111827]">
                    {item.title || item.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 max-w-xl text-xs font-bold leading-6 text-[#8796ad]">
                    {item.excerpt || item.email || "No description"}
                  </p>
                </td>
                <td className="px-6 py-5 text-sm font-bold text-[#8a9ab3]">
                  {isUsers ? item.role || "N/A" : item.slug || "N/A"}
                </td>
                <td className="px-6 py-5">
                  <StatusBadge value={item.status} />
                </td>
                <td className="px-6 py-5">
                  <div className="flex justify-center gap-2">
                    <button
                      className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-sm font-black text-[#5a4cf0] shadow-sm"
                      onClick={() => onEdit(item)}
                      title="Edit"
                      type="button"
                    >
                      E
                    </button>
                    <button
                      className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-sm font-black text-[#c72424] shadow-sm"
                      onClick={() => onDelete(item)}
                      title="Delete"
                      type="button"
                    >
                      D
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="px-6 py-10 text-sm font-black text-[#8796ad]"
                colSpan="4"
              >
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Pagination({
  currentPage,
  onPageChange,
  pageSize,
  totalItems,
  totalPages,
}) {
  if (!totalItems) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm font-bold text-[#667893]">
        Showing {start}-{end} of {totalItems}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-black text-[#0d274d] disabled:cursor-not-allowed disabled:opacity-40"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          type="button"
        >
          Prev
        </button>
        {pages.map((page) => (
          <button
            className={`h-10 min-w-10 rounded-xl px-3 text-sm font-black ${
              currentPage === page
                ? "bg-[#5a4cf0] text-white"
                : "border border-slate-200 text-[#0d274d]"
            }`}
            key={page}
            onClick={() => onPageChange(page)}
            type="button"
          >
            {page}
          </button>
        ))}
        <button
          className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-black text-[#0d274d] disabled:cursor-not-allowed disabled:opacity-40"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function ResourceModal({ children, isOpen, mode, onClose, resourceLabel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-[#0f172a]/50 px-4 py-8">
      <div className="max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_28px_90px_rgba(15,23,42,.28)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#5a4cf0]">
              {resourceLabel}
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#111827]">
              {mode === "edit"
                ? `Edit ${resourceLabel}`
                : `Create ${resourceLabel}`}
            </h2>
          </div>
          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-lg font-black text-[#64748b]"
            onClick={onClose}
            type="button"
          >
            x
          </button>
        </div>
        <div className="max-h-[calc(92vh-90px)] overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

function ServiceForm({
  editingId,
  form,
  onApplyPattern,
  onCancel,
  onChange,
  onSubmit,
}) {
  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="rounded-2xl border border-[#f4d38b] bg-[#fff9e8] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-black text-[#0d274d]">
              SEO Service Pattern
            </h3>
            <p className="mt-1 text-sm font-bold leading-6 text-[#7b6a4a]">
              Title and target keywords থেকে original structured service
              content, headings, meta copy, benefits, and related searches
              generate করবে.
            </p>
          </div>
          <button
            className="h-11 rounded-xl bg-[#0d274d] px-5 text-sm font-black text-[#ffd366]"
            onClick={onApplyPattern}
            type="button"
          >
            Generate Pattern
          </button>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Title"
          name="title"
          onChange={onChange}
          value={form.title}
        />
        <Field label="Slug" name="slug" onChange={onChange} value={form.slug} />
      </div>
      <Field
        label="Excerpt"
        name="excerpt"
        onChange={onChange}
        textarea
        value={form.excerpt}
      />
      <RichContentEditor
        label="Content"
        name="content"
        onChange={onChange}
        value={form.content}
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Image URL"
          name="image"
          onChange={onChange}
          value={form.image}
        />
        <Field
          label="Meta Title"
          name="metaTitle"
          onChange={onChange}
          value={form.metaTitle}
        />
      </div>
      <Field
        label="Meta Description"
        name="metaDescription"
        onChange={onChange}
        textarea
        value={form.metaDescription}
      />
      <Field
        label="Keywords, comma separated"
        name="keywords"
        onChange={onChange}
        value={form.keywords}
      />
      <Field
        label="Benefits, one per line"
        name="benefits"
        onChange={onChange}
        textarea
        value={form.benefits}
      />
      <SelectField
        label="Status"
        name="status"
        onChange={onChange}
        options={["published", "draft"]}
        value={form.status}
      />
      <FormActions editingId={editingId} label="Service" onCancel={onCancel} />
    </form>
  );
}

function BlogForm({ editingId, form, onCancel, onChange, onSubmit }) {
  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Title"
          name="title"
          onChange={onChange}
          value={form.title}
        />
        <Field label="Slug" name="slug" onChange={onChange} value={form.slug} />
      </div>
      <Field
        label="Excerpt"
        name="excerpt"
        onChange={onChange}
        textarea
        value={form.excerpt}
      />
      <RichContentEditor
        label="Content"
        name="content"
        onChange={onChange}
        value={form.content}
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Image URL"
          name="image"
          onChange={onChange}
          value={form.image}
        />
        <Field
          label="Meta Title"
          name="metaTitle"
          onChange={onChange}
          value={form.metaTitle}
        />
      </div>
      <Field
        label="Meta Description"
        name="metaDescription"
        onChange={onChange}
        textarea
        value={form.metaDescription}
      />
      <Field
        label="Keywords, comma separated"
        name="keywords"
        onChange={onChange}
        value={form.keywords}
      />
      <SelectField
        label="Status"
        name="status"
        onChange={onChange}
        options={["published", "draft"]}
        value={form.status}
      />
      <FormActions editingId={editingId} label="Blog" onCancel={onCancel} />
    </form>
  );
}

function UserForm({ editingId, form, onCancel, onChange, onSubmit }) {
  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <Field label="Name" name="name" onChange={onChange} value={form.name} />
      <Field
        label="Email"
        name="email"
        onChange={onChange}
        type="email"
        value={form.email}
      />
      <Field
        label={editingId ? "New Password (optional)" : "Password"}
        name="password"
        onChange={onChange}
        type="password"
        value={form.password}
      />
      <div className="grid gap-5 md:grid-cols-2">
        <SelectField
          label="Role"
          name="role"
          onChange={onChange}
          options={["admin", "editor", "user"]}
          value={form.role}
        />
        <SelectField
          label="Status"
          name="status"
          onChange={onChange}
          options={["active", "inactive"]}
          value={form.status}
        />
      </div>
      <FormActions editingId={editingId} label="User" onCancel={onCancel} />
    </form>
  );
}

function FormActions({ editingId, label, onCancel }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <button
        className="h-12 rounded-xl bg-[#5a4cf0] px-6 text-sm font-black text-white"
        type="submit"
      >
        {editingId ? `Update ${label}` : `Create ${label}`}
      </button>
      <button
        className="h-12 rounded-xl border border-slate-200 px-6 text-sm font-black text-[#0d274d]"
        onClick={onCancel}
        type="button"
      >
        Cancel
      </button>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    const storedUser = window.localStorage.getItem("nawras_admin_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [tab, setTab] = useState("services");
  const [services, setServices] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [serviceForm, setServiceForm] = useState(emptyService);
  const [blogForm, setBlogForm] = useState(emptyBlog);
  const [userForm, setUserForm] = useState(emptyUser);
  const [editing, setEditing] = useState({
    services: null,
    blogs: null,
    users: null,
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const refresh = async () => {
    const [serviceItems, blogItems, userItems] = await Promise.all([
      apiRequest("/services?all=true"),
      apiRequest("/blogs?all=true"),
      apiRequest("/users"),
    ]);
    setServices(serviceItems || []);
    setBlogs(blogItems || []);
    setUsers(userItems || []);
  };

  useEffect(() => {
    if (!user) return;
    let isMounted = true;

    Promise.all([
      apiRequest("/services?all=true"),
      apiRequest("/blogs?all=true"),
      apiRequest("/users"),
    ])
      .then(([serviceItems, blogItems, userItems]) => {
        if (!isMounted) return;
        setServices(serviceItems || []);
        setBlogs(blogItems || []);
        setUsers(userItems || []);
      })
      .catch((error) => {
        if (isMounted) {
          setMessage(error.message);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [user]);

  const currentItems = {
    services,
    blogs,
    users,
  }[tab];

  const filteredItems = currentItems.filter((item) => {
    const search = query.trim().toLowerCase();
    if (!search) return true;
    return [item.title, item.name, item.slug, item.email, item.status]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(search));
  });

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginatedItems = filteredItems.slice(
    (safePage - 1) * perPage,
    safePage * perPage,
  );

  const counts = {
    services: services.length,
    blogs: blogs.length,
    users: users.length,
  };

  const updateService = (event) =>
    setServiceForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const updateBlog = (event) =>
    setBlogForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const updateUser = (event) =>
    setUserForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const closeModal = () => {
    setModalOpen(false);
    setEditing((current) => ({ ...current, [tab]: null }));
    if (tab === "services") setServiceForm(emptyService);
    if (tab === "blogs") setBlogForm(emptyBlog);
    if (tab === "users") setUserForm(emptyUser);
  };

  const openAdd = () => {
    setEditing((current) => ({ ...current, [tab]: null }));
    if (tab === "services") setServiceForm(emptyService);
    if (tab === "blogs") setBlogForm(emptyBlog);
    if (tab === "users") setUserForm(emptyUser);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing((current) => ({ ...current, [tab]: item.id }));
    if (tab === "services") setServiceForm(toFormValues(item, emptyService));
    if (tab === "blogs") setBlogForm(toFormValues(item, emptyBlog));
    if (tab === "users") setUserForm(toFormValues(item, emptyUser));
    setModalOpen(true);
  };

  const saveService = async (event) => {
    event.preventDefault();
    const id = editing.services;
    setMessage(id ? "Updating service..." : "Creating service...");
    try {
      await apiRequest(id ? `/services/${id}` : "/services", {
        method: id ? "PATCH" : "POST",
        body: JSON.stringify(serviceForm),
      });
      await refresh();
      setMessage(id ? "Service updated" : "Service created");
      closeModal();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const saveBlog = async (event) => {
    event.preventDefault();
    const id = editing.blogs;
    setMessage(id ? "Updating blog..." : "Creating blog...");
    try {
      await apiRequest(id ? `/blogs/${id}` : "/blogs", {
        method: id ? "PATCH" : "POST",
        body: JSON.stringify(blogForm),
      });
      await refresh();
      setMessage(id ? "Blog updated" : "Blog created");
      closeModal();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const saveUser = async (event) => {
    event.preventDefault();
    const id = editing.users;
    setMessage(id ? "Updating user..." : "Creating user...");
    try {
      const body = { ...userForm };
      if (id && !body.password) {
        delete body.password;
      }
      await apiRequest(id ? `/users/${id}` : "/users", {
        method: id ? "PATCH" : "POST",
        body: JSON.stringify(body),
      });
      await refresh();
      setMessage(id ? "User updated" : "User created");
      closeModal();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteItem = async (item) => {
    const label = item.title || item.name || item.email;
    if (!window.confirm(`Delete "${label}"?`)) return;
    const path =
      tab === "services" ? "/services" : tab === "blogs" ? "/blogs" : "/users";
    setMessage("Deleting...");
    try {
      await apiRequest(`${path}/${item.id}`, { method: "DELETE" });
      await refresh();
      setMessage("Deleted");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("nawras_admin_token");
    localStorage.removeItem("nawras_admin_user");
    setUser(null);
  };

  const renderModalForm = () => {
    if (tab === "services") {
      return (
        <ServiceForm
          editingId={editing.services}
          form={serviceForm}
          onApplyPattern={() =>
            setServiceForm((current) => buildServicePattern(current))
          }
          onCancel={closeModal}
          onChange={updateService}
          onSubmit={saveService}
        />
      );
    }
    if (tab === "blogs") {
      return (
        <BlogForm
          editingId={editing.blogs}
          form={blogForm}
          onCancel={closeModal}
          onChange={updateBlog}
          onSubmit={saveBlog}
        />
      );
    }
    return (
      <UserForm
        editingId={editing.users}
        form={userForm}
        onCancel={closeModal}
        onChange={updateUser}
        onSubmit={saveUser}
      />
    );
  };

  if (!user) {
    return <LoginPanel onLogin={setUser} />;
  }

  return (
    <main className="min-h-screen bg-[#f3f6fb] text-[#13233b]" dir="ltr">
      <Sidebar
        activeTab={tab}
        counts={counts}
        setTab={(nextTab) => {
          setTab(nextTab);
          setQuery("");
          setPage(1);
        }}
        user={user}
      />

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-5 py-3 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-black text-[#111827]">
              {resourceMeta[tab].singular}
            </h1>
            <div className="flex items-center gap-3">
              <button
                className="hidden h-10 rounded-xl border border-slate-200 px-4 text-sm font-black text-[#0d274d] sm:block"
                type="button"
              >
                BN
              </button>
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#dcfce7] text-sm font-black text-[#16813a]">
                {(user.name || user.email || "A").slice(0, 2).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-black text-[#111827]">
                  {user.name || "Admin User"}
                </p>
                <p className="mt-0.5 inline-flex rounded bg-[#0aa66a] px-2 py-0.5 text-xs font-black text-white">
                  {user.role || "Admin"}
                </p>
              </div>
              <button
                className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-black text-[#0d274d]"
                onClick={logout}
                type="button"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <section className="px-5 py-6">
          <MobileTabs
            activeTab={tab}
            counts={counts}
            setTab={(nextTab) => {
              setTab(nextTab);
              setQuery("");
              setPage(1);
            }}
          />

          {message ? (
            <p className="mb-5 rounded-2xl border border-[#ffd366] bg-[#fff9e8] px-4 py-3 text-sm font-black text-[#0d274d]">
              {message}
            </p>
          ) : null}

          <div className="rounded-3xl bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,.06)] md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#111827]">
                  {resourceMeta[tab].title}
                </h2>
                <p className="mt-2 text-sm font-bold text-[#667893]">
                  {resourceMeta[tab].subtitle}
                </p>
              </div>
              <button
                className="h-12 rounded-2xl bg-[#5a4cf0] px-6 text-sm font-black text-white shadow-[0_14px_30px_rgba(90,76,240,.28)]"
                onClick={openAdd}
                type="button"
              >
                + {resourceMeta[tab].addLabel}
              </button>
            </div>

            <div className="my-7 rounded-3xl border border-slate-200 bg-[#fbfcff] p-4">
              <div className="grid gap-4 lg:grid-cols-[160px_1fr_140px]">
                <label className="block">
                  <span className="text-xs font-black uppercase tracking-[0.16em] text-[#667893]">
                    Per Page
                  </span>
                  <select
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-[#111827]"
                    onChange={(event) => {
                      setPerPage(Number(event.target.value));
                      setPage(1);
                    }}
                    value={perPage}
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-black uppercase tracking-[0.16em] text-[#667893]">
                    {resourceMeta[tab].singular}
                  </span>
                  <input
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold outline-none focus:border-[#5a4cf0] focus:ring-4 focus:ring-[#5a4cf0]/10"
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Search..."
                    value={query}
                  />
                </label>
                <button
                  className="mt-6 h-11 rounded-xl border border-slate-200 bg-[#eef2f7] px-4 text-sm font-black text-[#64748b]"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                  type="button"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <ResourceTable
                items={paginatedItems}
                onDelete={deleteItem}
                onEdit={openEdit}
                type={tab}
              />
            </div>
            <Pagination
              currentPage={safePage}
              onPageChange={setPage}
              pageSize={perPage}
              totalItems={filteredItems.length}
              totalPages={totalPages}
            />
          </div>
        </section>
      </div>

      <ResourceModal
        isOpen={modalOpen}
        mode={editing[tab] ? "edit" : "create"}
        onClose={closeModal}
        resourceLabel={resourceMeta[tab].singular}
      >
        {renderModalForm()}
      </ResourceModal>
    </main>
  );
}
