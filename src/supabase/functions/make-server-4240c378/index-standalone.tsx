import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

// ===== INLINE KV STORE =====
const kvClient = () => createClient(
  Deno.env.get("SUPABASE_URL"),
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
);

const kv = {
  set: async (key: string, value: any): Promise<void> => {
    const supabase = kvClient();
    const { error } = await supabase.from("kv_store_4240c378").upsert({ key, value });
    if (error) throw new Error(error.message);
  },
  
  get: async (key: string): Promise<any> => {
    const supabase = kvClient();
    const { data, error } = await supabase.from("kv_store_4240c378").select("value").eq("key", key).maybeSingle();
    if (error) throw new Error(error.message);
    return data?.value;
  },
  
  del: async (key: string): Promise<void> => {
    const supabase = kvClient();
    const { error } = await supabase.from("kv_store_4240c378").delete().eq("key", key);
    if (error) throw new Error(error.message);
  },
  
  mset: async (keys: string[], values: any[]): Promise<void> => {
    const supabase = kvClient();
    const { error } = await supabase.from("kv_store_4240c378").upsert(keys.map((k, i) => ({ key: k, value: values[i] })));
    if (error) throw new Error(error.message);
  },
  
  mget: async (keys: string[]): Promise<any[]> => {
    const supabase = kvClient();
    const { data, error } = await supabase.from("kv_store_4240c378").select("value").in("key", keys);
    if (error) throw new Error(error.message);
    return data?.map((d) => d.value) ?? [];
  },
  
  mdel: async (keys: string[]): Promise<void> => {
    const supabase = kvClient();
    const { error } = await supabase.from("kv_store_4240c378").delete().in("key", keys);
    if (error) throw new Error(error.message);
  },
  
  getByPrefix: async (prefix: string): Promise<any[]> => {
    const supabase = kvClient();
    const { data, error } = await supabase.from("kv_store_4240c378").select("key, value").like("key", prefix + "%");
    if (error) throw new Error(error.message);
    return data?.map((d) => d.value) ?? [];
  }
};

// ===== HONO APP =====
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-4240c378/health", (c) => {
  return c.json({ status: "ok" });
});

// --- AUTH ROUTES ---

// Get Google OAuth client ID
app.get("/make-server-4240c378/auth/google/config", (c) => {
  const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
  if (!clientId) {
    return c.json({ error: "Google OAuth not configured" }, 500);
  }
  return c.json({ clientId });
});

// Handle Google OAuth callback
app.post("/make-server-4240c378/auth/google", async (c) => {
  try {
    const { code, redirect_uri } = await c.req.json();

    if (!code || !redirect_uri) {
      return c.json({ error: "Missing code or redirect_uri" }, 400);
    }

    const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
    const clientSecret = Deno.env.get('GOOGLE_CLIENT_SECRET');

    if (!clientId || !clientSecret) {
      return c.json({ error: "Google OAuth not configured on server" }, 500);
    }

    console.log("Exchanging Google auth code for tokens...");

    // Exchange authorization code for access token
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenResponse.ok) {
      const errorData = await tokenResponse.text();
      console.error("Google token exchange error:", errorData);
      return c.json({ error: "Failed to authenticate with Google" }, 400);
    }

    const tokens = await tokenResponse.json();

    // Get user info from Google
    const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });

    if (!userInfoResponse.ok) {
      console.error("Failed to fetch Google user info");
      return c.json({ error: "Failed to get user information" }, 400);
    }

    const googleUser = await userInfoResponse.json();

    // Create or authenticate user in Supabase
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    // Check if user exists
    const { data: existingUsers } = await supabase.auth.admin.listUsers();
    const existingUser = existingUsers?.users.find(u => u.email === googleUser.email);

    let userId: string;

    if (existingUser) {
      // User exists, use their ID
      userId = existingUser.id;
    } else {
      // Create new user
      const { data: newUserData, error: createError } = await supabase.auth.admin.createUser({
        email: googleUser.email,
        email_confirm: true,
        user_metadata: {
          full_name: googleUser.name,
          avatar_url: googleUser.picture,
          provider: 'google'
        }
      });

      if (createError) {
        console.error("Error creating user:", createError);
        return c.json({ error: createError.message }, 400);
      }

      userId = newUserData.user.id;
    }

    // Generate Supabase session for the user
    const { data: sessionData, error: sessionError } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email: googleUser.email,
    });

    if (sessionError) {
      console.error("Error generating session:", sessionError);
      return c.json({ error: "Failed to create session" }, 500);
    }

    return c.json({ 
      success: true, 
      user: {
        id: userId,
        email: googleUser.email,
        user_metadata: {
          full_name: googleUser.name,
          avatar_url: googleUser.picture
        }
      },
      session: sessionData
    });

  } catch (error: any) {
    console.error("Google OAuth error:", error);
    return c.json({ error: error.message || "Authentication failed" }, 500);
  }
});

app.post("/make-server-4240c378/signup", async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    });

    if (error) {
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, user: data.user });
  } catch (error: any) {
    console.error("Signup error:", error);
    return c.json({ error: error.message || "Failed to create user" }, 500);
  }
});

// --- MANIFESTO ROUTES ---

app.get("/make-server-4240c378/manifesto", async (c) => {
  try {
    let signatures = await kv.get("manifesto_signatures") || [];
    const count = await kv.get("manifesto_count") || 0;
    
    // Auto-Migration: Assign IDs to old signatures so they can be moderated
    let modified = false;
    signatures = signatures.map((s: any) => {
      if (!s.id) {
        modified = true;
        return { ...s, id: crypto.randomUUID() };
      }
      return s;
    });

    if (modified) {
      await kv.set("manifesto_signatures", signatures);
    }

    return c.json({ signatures, count });
  } catch (error) {
    console.error("Error fetching manifesto:", error);
    return c.json({ error: "Failed to fetch manifesto" }, 500);
  }
});

app.post("/make-server-4240c378/manifesto", async (c) => {
  try {
    const body = await c.req.json();
    const { name, location, fax_number } = body;
    
    // 1. Honeypot Check
    if (fax_number) {
        console.log("Bot detected (honeypot triggered)");
        // Return success to confuse the bot, but don't save
        return c.json({ success: true, count: await kv.get("manifesto_count") || 0 });
    }

    if (!name || !location) {
      return c.json({ error: "Name and location are required" }, 400);
    }

    // 2. Input Sanitization & Validation
    const isSuspicious = (text: string) => {
        const lower = text.toLowerCase();
        return lower.includes("http") || 
               lower.includes("www.") || 
               lower.includes(".com") || 
               lower.includes(".net") || 
               lower.includes(".org") ||
               text.length > 50;
    };

    if (isSuspicious(name) || isSuspicious(location)) {
        return c.json({ error: "Invalid input detected. No links or long text allowed." }, 400);
    }

    // 3. Rate Limiting (Simple Global Spam Protection)
    // In a real app, use IP. Here we use a KV lock for high velocity.
    const lastSignKey = "last_signature_time";
    const lastSignTime = await kv.get(lastSignKey);
    const now = Date.now();
    
    // If last signature was less than 2 seconds ago, it might be a spam attack
    if (lastSignTime && (now - Number(lastSignTime) < 2000)) {
        return c.json({ error: "System busy. Please try again in a moment." }, 429);
    }
    await kv.set(lastSignKey, now);

    const newSignature = {
      id: crypto.randomUUID(),
      name: name.slice(0, 30).trim(), // Truncate just in case
      location: location.slice(0, 50).trim(),
      timestamp: new Date().toISOString()
    };

    // Get existing signatures
    const signatures = await kv.get("manifesto_signatures") || [];
    // Prepend new signature
    const updatedSignatures = [newSignature, ...signatures].slice(0, 100); // Keep last 100 for display
    
    // Get current count
    let count = await kv.get("manifesto_count") || 0;
    count++;

    // Update KV
    await kv.set("manifesto_signatures", updatedSignatures);
    await kv.set("manifesto_count", count);

    return c.json({ success: true, count, signature: newSignature });
  } catch (error) {
    console.error("Error signing manifesto:", error);
    return c.json({ error: "Failed to sign manifesto" }, 500);
  }
});

app.delete("/make-server-4240c378/manifesto/:id", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const body = await c.req.parseBody();

    const id = c.req.param('id');
    const signatures = await kv.get("manifesto_signatures") || [];
    const updatedSignatures = signatures.filter((s: any) => s.id !== id);
    
    // Decrement count if we removed something
    let count = await kv.get("manifesto_count") || 0;
    if (updatedSignatures.length < signatures.length && count > 0) {
        count--;
    }

    await kv.set("manifesto_signatures", updatedSignatures);
    await kv.set("manifesto_count", count);

    return c.json({ success: true, count, signatures: updatedSignatures });
  } catch (error: any) {
    console.error("Error deleting signature:", error);
    return c.json({ error: error.message }, 500);
  }
});

// --- INTEL FEED ROUTES ---

app.get("/make-server-4240c378/intel", async (c) => {
  try {
    const feed = await kv.get("intel_feed") || [];
    
    // Check for admin view
    const authHeader = c.req.header('Authorization');
    let isAdmin = false;

    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      if (token && token !== Deno.env.get('SUPABASE_ANON_KEY')) {
         const supabase = createClient(
          Deno.env.get('SUPABASE_URL') || '',
          Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
        );
        const { data: { user }, error } = await supabase.auth.getUser(token);
        if (user?.email === 'harriscj@everdiligentconsulting.com') {
          isAdmin = true;
        }
      }
    }

    // If admin, return all. If not, return only approved.
    const visibleFeed = isAdmin 
      ? feed 
      : feed.filter((item: any) => item.status === 'approved');

    return c.json({ feed: visibleFeed, isAdmin });
  } catch (error) {
    console.error("Error fetching intel:", error);
    return c.json({ error: "Failed to fetch intel" }, 500);
  }
});

app.post("/make-server-4240c378/intel", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
       return c.json({ error: "Unauthorized" }, 401);
    }
    const token = authHeader.replace('Bearer ', '');
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    // Rate Limiting
    const lastPostKey = `last_post_${user.id}`;
    const lastPostTime = await kv.get(lastPostKey);
    const now = Date.now();
    
    if (lastPostTime && (now - Number(lastPostTime) < 15 * 60 * 1000)) { // 15 minutes
      return c.json({ error: "Frequency limit exceeded. Wait 15 minutes." }, 429);
    }

    const body = await c.req.json();
    const { title, category, content } = body;

    if (!title || !content) {
      return c.json({ error: "Title and content are required" }, 400);
    }

    const isAdmin = user.email === 'harriscj@everdiligentconsulting.com';
    const status = isAdmin ? 'approved' : 'pending';

    const newItem = {
      id: crypto.randomUUID(),
      title,
      category: category || "General",
      content,
      date: new Date().toISOString(),
      author_id: user.id,
      status // 'approved' or 'pending'
    };

    const feed = await kv.get("intel_feed") || [];
    const updatedFeed = [newItem, ...feed];

    await kv.set("intel_feed", updatedFeed);
    await kv.set(lastPostKey, now); // Update rate limit

    return c.json({ success: true, item: newItem, status });
  } catch (error) {
    console.error("Error posting intel:", error);
    return c.json({ error: "Failed to post intel" }, 500);
  }
});

app.put("/make-server-4240c378/intel/:id/status", async (c) => {
  try {
     const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const id = c.req.param('id');
    const { status } = await c.req.json();

    const feed = await kv.get("intel_feed") || [];
    const updatedFeed = feed.map((item: any) => {
      if (item.id === id) {
        return { ...item, status };
      }
      return item;
    });

    await kv.set("intel_feed", updatedFeed);
    return c.json({ success: true });

  } catch (error) {
    console.error("Error updating intel:", error);
    return c.json({ error: "Failed to update intel" }, 500);
  }
});

// --- ARCHIVES ROUTES ---

const ARCHIVE_BUCKET = 'make-4240c378-archives';

app.get("/make-server-4240c378/archives", async (c) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    
    // Ensure bucket exists
    const { data: buckets } = await supabase.storage.listBuckets();
    if (!buckets?.find((b: any) => b.name === ARCHIVE_BUCKET)) {
        await supabase.storage.createBucket(ARCHIVE_BUCKET, { public: false, fileSizeLimit: 52428800 });
    }

    const { data: files, error } = await supabase.storage
        .from(ARCHIVE_BUCKET)
        .list();

    if (error) throw error;

    return c.json({ files });
  } catch (error: any) {
    console.error("Error fetching archives:", error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-4240c378/archives", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const body = await c.req.parseBody();
    const file = body['file'];

    if (!file || !(file instanceof File)) {
        return c.json({ error: "No file uploaded" }, 400);
    }

    // Upload to Storage
    const { data, error: uploadError } = await supabase.storage
        .from(ARCHIVE_BUCKET)
        .upload(file.name, file, {
            upsert: true,
            contentType: file.type
        });

    if (uploadError) throw uploadError;

    return c.json({ success: true, data });
  } catch (error: any) {
    console.error("Error uploading archive:", error);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-4240c378/archives/upload-token", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const { filename } = await c.req.json();
    if (!filename) return c.json({ error: "Filename required" }, 400);

    // Ensure bucket exists (idempotent)
    const { data: buckets } = await supabase.storage.listBuckets();
    if (!buckets?.find((b: any) => b.name === ARCHIVE_BUCKET)) {
        await supabase.storage.createBucket(ARCHIVE_BUCKET, { public: false, fileSizeLimit: 52428800 });
    }

    const { data, error: tokenError } = await supabase.storage
        .from(ARCHIVE_BUCKET)
        .createSignedUploadUrl(filename);

    if (tokenError) throw tokenError;

    return c.json({ 
        token: data.token, 
        path: data.path, 
        signedUrl: data.signedUrl,
        bucket: ARCHIVE_BUCKET 
    });

  } catch (error: any) {
    console.error("Error generating upload token:", error);
    return c.json({ error: error.message }, 500);
  }
});

app.delete("/make-server-4240c378/archives/:name", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const name = c.req.param('name');
    const { error: deleteError } = await supabase.storage
        .from(ARCHIVE_BUCKET)
        .remove([name]);

    if (deleteError) throw deleteError;

    return c.json({ success: true });
  } catch (error: any) {
     return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-4240c378/archives/:name/download", async (c) => {
    try {
        const name = c.req.param('name');
        const supabase = createClient(
            Deno.env.get('SUPABASE_URL') || '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
        );

        const { data, error } = await supabase.storage
            .from(ARCHIVE_BUCKET)
            .createSignedUrl(name, 60); // 60 seconds validity

        if (error) throw error;

        return c.json({ url: data.signedUrl });
    } catch (error: any) {
        return c.json({ error: error.message }, 500);
    }
});

// --- EXCLUSIVE BRIEFINGS ROUTES ---

app.get("/make-server-4240c378/briefings", async (c) => {
  try {
    const briefings = await kv.get("briefings") || [];
    return c.json({ briefings });
  } catch (error) {
    console.error("Error fetching briefings:", error);
    return c.json({ error: "Failed to fetch briefings" }, 500);
  }
});

app.post("/make-server-4240c378/briefings", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const { title, content, videoUrl } = await c.req.json();
    if (!title || !content) return c.json({ error: "Title and content required" }, 400);

    const newBriefing = {
        id: crypto.randomUUID(),
        title,
        content,
        videoUrl: videoUrl || "",
        date: new Date().toISOString(),
        author_id: user.id
    };

    const briefings = await kv.get("briefings") || [];
    const updatedBriefings = [newBriefing, ...briefings];
    
    await kv.set("briefings", updatedBriefings);

    return c.json({ success: true, briefing: newBriefing });
  } catch (error: any) {
    console.error("Error creating briefing:", error);
    return c.json({ error: error.message }, 500);
  }
});

app.delete("/make-server-4240c378/briefings/:id", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ error: "Unauthorized" }, 401);
    
    const token = authHeader.replace('Bearer ', '');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user || user.email !== 'harriscj@everdiligentconsulting.com') {
      return c.json({ error: "Unauthorized: Admin Access Required" }, 403);
    }

    const id = c.req.param('id');
    const briefings = await kv.get("briefings") || [];
    const updatedBriefings = briefings.filter((b: any) => b.id !== id);
    
    await kv.set("briefings", updatedBriefings);

    return c.json({ success: true });
  } catch (error: any) {
    console.error("Error deleting briefing:", error);
    return c.json({ error: error.message }, 500);
  }
});

Deno.serve(app.fetch);
