/* ==========================================================================
   Upside.Zone — tiny hash router + page content
   Routes look like  #/business  so they work on GitHub Pages with no server config.
   ========================================================================== */
(function () {
  "use strict";

  var EMAIL = "office@upside.zone";
  var arrow = '<span class="arrow" aria-hidden="true">→</span>';

  /* ---------- Icons ----------
     Line icons from Lucide (https://lucide.dev, ISC licence), inlined so they
     inherit colour from CSS and stay crisp at any size. */
  var ICONS = {
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    branch: '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    stamp: '<path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.69 0-3 1-3 3s1 2 1 3.5V13"/>',
    gamepad: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    terminal: '<path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>'
  };

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }


  /* ---------- Social media (the old site's snark, restored) ---------- */
  var BRANDS = {
    // Simple Icons (CC0)
    facebook: '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
    x: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>'
  };
  function brand(name) {
    return '<svg class="brand-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + BRANDS[name] + '</svg>';
  }

  var SOCIAL = {
    facebook: {
      title: "Facebook",
      body:
        '<p>Really …???? Look, we get the idea of Facebook, but would you really want us to disclose information on your projects to the general public?</p>' +
        '<p>We follow a number of commandments, one of which is <strong>“Loose lips sink ships”</strong>! Confidentiality is not just a synonym for “skip reading” a 6-paragraph article in an agreement. So we hope you understand that this is just not an option (or at least not until more marketing people join).</p>' +
        '<p>But wait … some of us said we have no choice but doing this … so let’s be pragmatic. We’ll create an account on Facebook if at least 10 people vote for it. Cast your vote below — it just sends us an email that counts one up.</p>' +
        '<p>Should this materialise, you could then follow us and witness dozens of entirely unnecessary posts a week, each telling you how awesome our morning ride to work was … (or something of that sort).</p>' +
        '<p><a class="btn btn-outline btn-sm" href="mailto:' + EMAIL + '?subject=' + encodeURIComponent("I vote for an Upside.Zone Facebook page") + '">Cast my vote ' + '<span class="arrow" aria-hidden="true">→</span></a></p>'
    },
    x: {
      title: "Twitter (now X)",
      body:
        '<p>OK, so if you clicked on this without first seeing Facebook, go and <button type="button" class="linklike" data-social="facebook">click on Facebook</button> even if you just use Twitter, read it and come back.</p>' +
        '<p>Considering that you read what we have to say about Facebook, there is one more question to ask. Do you think a 140-character tweet limit mitigates the damage we could do by openly posting stuff about your projects? Well, we don’t. (It’s 280 characters now, which really doesn’t help.)</p>' +
        '<p>And unlike Facebook, we will absolutely never (except, of course, if more marketing people join) create a Twitter account. Or an X account. Or whatever it’s called next week.</p>'
    }
  };

  var dialog = document.getElementById("social-dialog");
  function openSocial(key) {
    var item = SOCIAL[key];
    if (!item || !dialog) return;
    dialog.querySelector(".dlg-title").innerHTML = brand(key) + item.title;
    dialog.querySelector(".dlg-body").innerHTML = item.body;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(".dlg-body").scrollTop = 0;
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-social]");
    if (t) { e.preventDefault(); openSocial(t.getAttribute("data-social")); return; }
    if (e.target.closest("[data-close]") || e.target === dialog) dialog.close();
  });

  /* ---------- Reusable bits ---------- */

  function label(n, text) {
    return '<div class="label"><span class="n">' + n + '</span>' + text + '</div>';
  }

  function cards(items) {
    return '<div class="grid grid-2">' + items.map(function (it, i) {
      return '<article class="card">' +
        '<div class="card-top"><span class="ico">' + icon(it.icon) + '</span>' +
        '<span class="n">// 0' + (i + 1) + '</span></div>' +
        '<h3>' + it.title + '</h3>' +
        '<p>' + it.body + '</p>' +
        '<p class="punch">' + it.punch + '</p>' +
        '</article>';
    }).join("") + '</div>';
  }

  function pageHero(n, eyebrow, title, tagline, body, img) {
    return '<section class="page-hero on-dark"><div class="wrap page-hero-grid">' +
      '<div>' + label(n, eyebrow) +
        '<h1>' + title + '</h1>' +
        '<p class="tagline">' + tagline + '</p>' +
        '<p class="lead">' + body + '</p>' +
      '</div>' +
      '<div class="page-hero-art">' +
        (ICONS[img] ? icon(img) : '<img src="images/' + img + '" alt="" class="small">') +
      '</div>' +
      '</div></section>';
  }

  function cta(title, text) {
    return '<section class="section"><div class="wrap"><div class="cta on-dark">' +
      '<img src="images/crown.png" alt="" width="64" height="64">' +
      '<div><h2>' + title + '</h2><p>' + text + '</p></div>' +
      '<a class="btn btn-primary" href="#/contact">Get in touch ' + arrow + '</a>' +
      '</div></div></section>';
  }

  /* ---------- Pages ---------- */

  var pages = {};

  pages["/"] = {
    title: "Where Edge Counts",
    render: function () {
      return '' +
        // Hero
        '<section class="hero grid-bg"><div class="wrap">' +
          '<div class="hero-grid">' +
            '<div>' +
              '<p class="prompt"><b>$</b> whoami --vienna<span class="cursor">_</span></p>' +
              '<h1>Where <span class="hl">edge</span> counts.</h1>' +
              '<p class="lead">Business and technology consultants, pencil pushers sometimes, geeks most of the time — and whatever else fits that realm.</p>' +
              '<div class="btn-row">' +
                '<a class="btn btn-primary" href="#/contact">Work with us ' + arrow + '</a>' +
                '<a class="btn btn-outline" href="#/strengths">Why us</a>' +
              '</div>' +
            '</div>' +
            '<img class="hero-art" src="images/hero.svg" alt="A terminal window showing a chart that breaks sharply upward, crowned by the Upside.Zone crown" width="560" height="520">' +
          '</div>' +
          '<nav class="index-strip" aria-label="Sections">' +
            '<a href="#/business"><span class="n">01</span><strong>Business <span>→</span></strong></a>' +
            '<a href="#/technology"><span class="n">02</span><strong>Technology <span>→</span></strong></a>' +
            '<a href="#/strengths"><span class="n">03</span><strong>Strengths <span>→</span></strong></a>' +
            '<a href="#/contact"><span class="n">04</span><strong>Contact <span>→</span></strong></a>' +
          '</nav>' +
        '</div></section>' +

        // About
        '<section class="section"><div class="wrap split">' +
          '<div>' + label("01", "About us") +
            '<h2>We are a group of <span class="hl">highly trained</span> enthusiasts.</h2>' +
            '<p class="lead">The subheader sounded a bit smarter when it was first written, but honestly, that’s the case. Look at the services below and you’ll see in much more detail what we have to offer.</p>' +
            '<p>But as in any other business, it’s not just about the person that runs it but about the people that contribute. So in a nutshell, we are an outstanding selection of experts with senior skills in business and technology matters.</p>' +
          '</div>' +
          '<figure class="duo-frame">' +
            '<div class="duo"><img class="flat" src="images/about.svg" alt="Illustration of four people working side by side at a long desk" width="640" height="400" loading="lazy"></div>' +
            '<figcaption><span>fig. 01</span> the team, hard at work (roughly)</figcaption>' +
          '</figure>' +
        '</div></section>' +

        // Services
        '<section class="section alt grid-bg"><div class="wrap">' +
          '<div class="section-head">' + label("02", "Services") +
          '<h2>Business <span class="hl">&amp;</span> technology consulting</h2></div>' +
          '<div class="grid grid-2">' +
            '<a class="card service-card" href="#/business">' +
              '<div class="art">' + icon("briefcase") + '</div>' +
              '<h3>Business — corporate, legal, gov, …</h3>' +
              '<p>Well, sounds a bit vague, huh? There are many issues arising from starting or running a company. Just benefit from our experience (sounds better than “mistakes”)!</p>' +
              '<span class="more">Business consulting ' + arrow + '</span></a>' +
            '<a class="card service-card" href="#/technology">' +
              '<div class="art">' + icon("terminal") + '</div>' +
              '<h3>Technology — what we enjoy most</h3>' +
              '<p>Whilst we have plenty of knowledge in business related matters, we need to see code at some point during the day … for sanity reasons!</p>' +
              '<span class="more">Technology consulting ' + arrow + '</span></a>' +
          '</div>' +
        '</div></section>' +

        // Strengths teaser
        '<section class="section"><div class="wrap split">' +
          '<div>' + label("03", "Our strengths") +
            '<h2>We have suffered, <span class="hl">big time!</span></h2>' +
            '<p>How many times have you come across an issue you knew was trouble? Silly stuff you wouldn’t even want to pay close attention to? Year-end accounts, quality assurance processes, code libraries that should just work, forecasts, Excel formulas, etc.</p>' +
            '<p>We love these challenges! After all, we are not in our early twenties anymore (although we are close). Discos and parties are long gone, so if you are looking for someone to take care of the stuff no one else wants …</p>' +
            '<a class="btn btn-outline" href="#/strengths">Absolutely click here ' + arrow + '</a>' +
          '</div>' +
          '<div class="tile-grid" aria-hidden="true">' +
            [["stamp", "No red tape"], ["gamepad", "No blame game"], ["phone", "Your call"], ["megaphone", "No jargon"]].map(function (t) {
              return '<div><span class="ico">' + icon(t[0]) + '</span><span>' + t[1] + '</span></div>';
            }).join("") +
          '</div>' +
        '</div></section>' +

        // Team
        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head">' + label("04", "Our team") +
          '<h2>This is us: the best-looking, <span class="hl">best-earning hipsters around.</span></h2></div>' +
          '<div class="team-grid">' +
            '<figure><img src="images/team-1.jpg" alt="" loading="lazy"><figcaption>CEO</figcaption></figure>' +
            '<figure><img src="images/team-2.jpg" alt="" loading="lazy"><figcaption>Lead geek</figcaption></figure>' +
            '<figure><img src="images/team-3.jpg" alt="" loading="lazy"><figcaption>Numbers</figcaption></figure>' +
            '<figure><img src="images/team-4.png" alt="" loading="lazy"><figcaption>Senior senior</figcaption></figure>' +
          '</div>' +
          '<div class="reveal">' +
            '<img src="images/hipster.svg" alt="Cartoon of a moustached man in a suit and glasses, hands on hips" width="150" height="248" loading="lazy">' +
            '<div><p class="lead">You didn’t buy that for a single second, right? Or did you?</p>' +
            '<p>Mystery solved — do you really think a bunch of hard-core pencil pushers and nerds look like that? Everyone has these team pages nowadays, so we just had to follow the trend. Whilst we don’t look that awesome, rest assured that we dress well and have good manners (most of the time). If you still feel the need to see our faces … hire us, and resistance will become futile!</p></div>' +
          '</div>' +
        '</div></section>' +

        cta("Get in touch", "Send us your queries — we’ll get back to you.");
    }
  };

  pages["/business"] = {
    title: "Business",
    render: function () {
      return pageHero("01", "Services", "Business", "and corporate consulting",
          "“Consulting” as a term gives us the creeps. It’s often associated with vague, non-measurable goals. What do we do differently? We bring experience and dedication to problem solving to the table. If we can’t do what we said we can, simply don’t pay us. (With more legal people joining there’s probably a disclaimer coming, but for now, that’s exactly what it is.)",
          "briefcase") +
        '<section class="section alt grid-bg"><div class="wrap">' +
        cards([
          { icon: "rocket", title: "Start-ups",
            body: "Start-ups are built around a great idea which, ideally, turns founders into millionaires. Often bureaucracy kills the spirit, and founders turn into executive bureaucrats without portfolio.",
            punch: "With us, you focus on what turns you into a millionaire — we keep the infrastructure going!" },
          { icon: "message", title: "Communication",
            body: "You know that writing emails appropriately IS a big deal, and you wouldn’t let random staff broker a deal with your best client. The problem is, they have to learn in order to not mess with your business.",
            punch: "How to write, speak or express an opinion isn’t rocket science, but it takes experience and training. We’ve got you covered." },
          { icon: "scale", title: "Legal",
            body: "First off, none of us are lawyers (fortunately). But we’ve seen the difficulty in legal documents — not just drafting them against vague requirements, but understanding what happens if certain articles aren’t part of the deal. How does your contract look when challenged in court?",
            punch: "That’s where you learn what to improve. Alternatively, get us involved." },
          { icon: "chart", title: "Finance",
            body: "Cashflow, forecasts, scheduled reporting … numbers and maths — all stuff that needs to be accurate, reliable and well documented. Let’s just say we’ve been part of a few shareholders’ meetings during our careers, so we know the drill.",
            punch: "Excel is not just a state of mind for us, but a program that can help you achieve great things with little effort." }
        ]) +
        '</div></section>' +
        '<section class="section"><div class="wrap split" style="align-items:start">' +
          '<div>' + label("FAQ", "Taxes") + '<h2>Something you think we missed?</h2>' +
            '<p class="lead">Yes — deliberately, and for a number of reasons.</p></div>' +
          '<ol class="reasons">' +
            '<li>There are plenty of people out there who will give you excellent advice on how to keep the majority of what you earn.</li>' +
            '<li>With a certain degree of confidence, you’ll have to pay back what you saved (plus fines) unless you hired one of the big firms.</li>' +
            '<li>Even if you work with the big firms, it’s sometimes cheaper to just pay the taxes instead of them.</li>' +
            '<li>Never think of financial authorities as stupid and unable to find your offshore company structure. In our experience it was always the financial authorities that hurt people most. So if you’re a billionaire, relocate to Switzerland; otherwise, optimise, but don’t be ridiculous.</li>' +
          '</ol>' +
        '</div></section>' +
        cta("Wanna contact us?", "Drop us an email or fill in the form.");
    }
  };

  pages["/technology"] = {
    title: "Technology",
    render: function () {
      return pageHero("02", "Services", "Technology", "and software consulting",
          "It’s likely impossible for us to cover every technology stack used across your projects. That said, we strongly believe we’ve got what it takes to be on top of things. With all the new stuff happening every day, you may even consider rewriting part of your legacy system with contemporary technology. One way or the other, speak to us and find out what can be done!",
          "terminal") +
        '<section class="section alt grid-bg"><div class="wrap">' +
        cards([
          { icon: "layers", title: "Application design",
            body: "Large-scale apps didn’t always start that way. That’s OK unless you get slashdotted. Even if traffic increases gradually you may end up in a rewrite. If you’re already there, we can help you optimise.",
            punch: "Otherwise, involve us in planning your technology stack to find the quickest and most efficient way to take off." },
          { icon: "refresh", title: "Staying relevant",
            body: "It’s exhausting to keep investing time and effort just to keep pace with the latest buzz. But if you don’t, you may become irrelevant at some point. To avoid getting carried away rewriting a working system, call us.",
            punch: "Most of the time it’s a great idea to tweak — it’s rarely necessary to reinvent the wheel." },
          { icon: "branch", title: "Open source",
            body: "We’ll take care of proprietary solutions, of course! What we mean is that we’re always keen to push for open source technology (Linux, MySQL, etc.), with the added benefit of freedom from vendor lock-in.",
            punch: "No worries, we won’t publish your app on GitHub. Whatever we develop for you is entirely yours." },
          { icon: "gauge", title: "Code analysis",
            body: "Got issues with performance or workflow? We started when bandwidth was precious and high-performance servers had 4 GB of RAM. We have a pretty clear idea how to tweak the hell out of an IT infrastructure.",
            punch: "We’re also not the type to do the “this code is awful, it needs a rewrite” thing." }
        ]) +
        '</div></section>' +
        cta("Wanna contact us?", "Drop us an email or fill in the form.");
    }
  };

  pages["/strengths"] = {
    title: "Strengths",
    render: function () {
      return pageHero("03", "Who we are", "Strengths", "or, in other words, non-weaknesses!",
          "Usually these kinds of pages start with a whole lot of corporate b**ls**t. Never mind — we’re not going to swagger around for another five paragraphs until you’re comatose. Instead, this page is dedicated to making you aware of the stuff we <em>don’t</em> do. Sounds odd, but keep reading.",
          "shield") +
        '<section class="section alt grid-bg"><div class="wrap">' +
        cards([
          { icon: "stamp", title: "Red tape",
            body: "We all know what that is, right? Addressing the right person in the right tone at the right time to avoid bureaucratic backlash of all kinds. We don’t do it … call us whatever you want … but please, don’t red-tape.",
            punch: "However, we know how to handle it. If you have someone who’s obsessed with it, we’ll find a noble match." },
          { icon: "gamepad", title: "Blame game",
            body: "<em>“It’s not my fault, I didn’t write this code, please speak to XXX, I know it’s their fault.”</em> Oh no … how we hate that. If we cocked up, we’ll just tell you. You can then fire us and send your army of lawyers to retaliate.",
            punch: "Really, don’t expect us to play the blame game — it’s your time and your business!" },
          { icon: "phone", title: "Your call",
            body: "Leaning back, formulating complex correspondence none of your decision makers bothers reading? A pretty convenient way of doing nothing whilst leaving the ball in your court, right? This MO rings a bell, no?",
            punch: "Rest assured, we’ll keep pestering you until we have the feedback needed to do a quality job." },
          { icon: "megaphone", title: "Jargon",
            body: "We went through many chapters of <em>“how to sound smart without saying anything”</em>. If you need that for a presentation, so be it. But generally, simple is what keeps people focused. We don’t want to complicate the reasons you actually hired us.",
            punch: "So if you need, we can <em>align our strategy with your corporate goals</em> — but generally, we’ll just <em>work hard</em>." }
        ]) +
        '</div></section>' +
        cta("Wanna work with us?", "Tell us what nobody else wants to deal with.");
    }
  };

  pages["/contact"] = {
    title: "Contact",
    render: function () {
      return pageHero("04", "Contact", "Get in <span class=\"hl\" style=\"color:var(--accent)\">touch</span>", "send your queries",
          "Drop us an email directly or use the form — it opens your mail app with everything filled in.",
          "crown.png") +
        '<section class="section alt grid-bg"><div class="wrap grid grid-2">' +
          '<div class="card">' +
            '<div class="card-top"><h3 style="margin:0">Upside Software GmbH</h3><span class="n">// HQ</span></div>' +
            '<ul class="kv">' +
              '<li><span class="k">Address</span><span>Gumpendorferstrasse 19<br>1060 Vienna, Austria</span></li>' +
              '<li><span class="k">Email</span><a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li>' +
              '<li><span class="k">Company reg.</span><span>464358F</span></li>' +
              '<li><span class="k">VAT</span><span>ATU72201324</span></li>' +
            '</ul>' +
          '</div>' +
          '<form class="card form" id="contact-form" novalidate>' +
            '<div class="card-top" style="margin:0"><h3 style="margin:0">Send a message</h3><span class="n">// MAILTO</span></div>' +
            '<label>Name<input name="name" autocomplete="name" required></label>' +
            '<label>Email<input name="email" type="email" autocomplete="email" required></label>' +
            '<label>Message<textarea name="message" required></textarea></label>' +
            '<button class="btn btn-primary" type="submit">Compose email ' + arrow + '</button>' +
            '<p class="hint">Opens your email client — nothing is sent from this page.</p>' +
          '</form>' +
        '</div></section>' +
        '<section class="section"><div class="wrap split" style="align-items:start">' +
          '<div>' + label("05", "Careers") + '<h2>Wanna work with us?</h2></div>' +
          '<div><p class="lead">Sure? We won’t be nice and you’ll suffer — for a while, like a lot …</p>' +
            '<p>But on the upside, after a few years you’ll be immune to ever getting dementia, or other diseases caused by not using your brain a lot! Send us an email.</p></div>' +
        '</div></section>' +
        '<section class="section alt"><div class="wrap split" style="align-items:start">' +
          '<div>' + label("06", "Social media") + '<h2>Where’s our Facebook?</h2>' +
            '<p class="lead">Short answer: there isn’t one. Long answer below.</p></div>' +
          '<div>' +
            '<details><summary><span class="sum">' + brand("facebook") + 'Facebook</span></summary><div class="body">' + SOCIAL.facebook.body + '</div></details>' +
            '<details><summary><span class="sum">' + brand("x") + 'Twitter <small>(now X)</small></span></summary><div class="body">' + SOCIAL.x.body + '</div></details>' +
          '</div>' +
        '</div></section>';
    },
    mount: function () {
      var form = document.getElementById("contact-form");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        var d = new FormData(form);
        var subject = "Enquiry from " + d.get("name");
        var body = d.get("message") + "\n\n— " + d.get("name") + " <" + d.get("email") + ">";
        window.location.href = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
      });
    }
  };

  /* Impressum — § 5 ECG, § 14 UGB, § 25 MedienG.
     Sources (Nov 2026): Firmenbuch (FN 464358 f) and WKO Firmen A–Z / GISA entry. */

  pages["/impressum"] = {
    title: "Impressum",
    render: function () {
      function row(k, v) { return '<li><span class="k">' + k + '</span><span>' + v + '</span></li>'; }
      return '<section class="page-hero on-dark"><div class="wrap">' +
          label("§", "Legal notice") +
          '<h1>Impressum</h1>' +
          '<p class="tagline">information pursuant to § 5 ECG, § 14 UGB and § 25 MedienG</p>' +
        '</div></section>' +

        '<section class="section alt grid-bg"><div class="wrap legal">' +

          '<div class="card">' +
            '<div class="card-top"><h3 style="margin:0">Company details</h3><span class="n">§ 5 ECG · § 14 UGB</span></div>' +
            '<ul class="kv">' +
              row("Company name<br><small>Firmenwortlaut</small>", "Upside Software GmbH") +
              row("Legal form<br><small>Rechtsform</small>", "Gesellschaft mit beschränkter Haftung (GmbH)") +
              row("Registered office<br><small>Sitz</small>", "Vienna, Austria") +
              row("Address<br><small>Anschrift</small>", "Gumpendorferstrasse 19<br>1060 Vienna, Austria") +
              row("Email", '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>') +
              row("Company register no.<br><small>Firmenbuchnummer</small>", "FN 464358 f") +
              row("Register court<br><small>Firmenbuchgericht</small>", "Handelsgericht Wien (Commercial Court Vienna)") +
              row("VAT ID<br><small>UID-Nummer</small>", "ATU72201324") +
              row("Managing director(s)<br><small>Geschäftsführung</small>", "Franz Gerhart") +
              row("Business purpose<br><small>Unternehmensgegenstand</small>", "Softwareentwicklung, Softwaredienstleistungen (software development and software services)") +
            '</ul>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-top"><h3 style="margin:0">Trade &amp; supervision</h3><span class="n">§ 5 ECG</span></div>' +
            '<ul class="kv">' +
              row("Chamber membership<br><small>Kammerzugehörigkeit</small>", "Wirtschaftskammer Wien, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT)") +
              row("Trade licence<br><small>Gewerbeberechtigung</small>", "Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik<br><small class=\"muted\">GISA-Zahl 29325030</small>") +
              row("Supervisory authority<br><small>Behörde gem. ECG</small>", "Magistratisches Bezirksamt für den 6. Bezirk, Wien") +
              row("Applicable regulations<br><small>Berufsrecht</small>", 'Gewerbeordnung (GewO), available at <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener">www.ris.bka.gv.at</a>') +
            '</ul>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-top"><h3 style="margin:0">Disclosure under media law</h3><span class="n">§ 25 MedienG</span></div>' +
            '<ul class="kv">' +
              row("Media owner &amp; publisher<br><small>Medieninhaber &amp; Herausgeber</small>", "Upside Software GmbH, Gumpendorferstrasse 19, 1060 Vienna, Austria") +
              row("Business purpose<br><small>Unternehmensgegenstand</small>", "Softwareentwicklung, Softwaredienstleistungen") +
              row("Editorial line<br><small>Grundlegende Richtung</small>", "Information about Upside Software GmbH and its business and technology consulting services.") +
            '</ul>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-top"><h3 style="margin:0">Disclaimer</h3><span class="n">Haftungsausschluss</span></div>' +
            '<p><strong>Content.</strong> The content of this website has been prepared with care. We nevertheless accept no liability for the accuracy, completeness or timeliness of the information provided. Some of it is, as you may have noticed, written with tongue firmly in cheek.</p>' +
            '<p><strong>Links.</strong> This website may contain links to external websites over whose content we have no control. The respective provider is solely responsible for the content of linked pages. Should we become aware of any infringements, we will remove such links immediately.</p>' +
            '<p><strong>Copyright.</strong> The content and works on this website are subject to Austrian copyright law. Any reproduction or use beyond the limits of copyright law requires our prior written consent.</p>' +
          '</div>' +

        '</div></section>';
    }
  };

  var notFound = {
    title: "Not found",
    render: function () {
      return '<section class="not-found grid-bg"><div class="wrap">' +
        '<img src="images/crown.png" alt="">' +
        '<p class="code">ERR 404 — route not found</p>' +
        '<h2>This zone has no upside.</h2>' +
        '<p class="lead" style="margin:0 auto 32px">The page you were looking for doesn’t exist.</p>' +
        '<a class="btn btn-primary" href="#/">Back home ' + arrow + '</a>' +
        '</div></section>';
    }
  };

  /* ---------- Router ---------- */

  var main = document.getElementById("main");
  var nav = document.getElementById("nav");
  var toggle = document.querySelector(".nav-toggle");
  var firstLoad = true;

  function currentPath() {
    // Accept "#/business", "#business", and legacy "#/home/1" style links from the old site.
    var h = window.location.hash.replace(/^#\/?/, "").split("?")[0];
    var path = "/" + h.replace(/\/+$/, "");
    if (/^\/home(\/.*)?$/.test(path)) path = "/";
    return path;
  }

  function render() {
    var path = currentPath();
    var page = pages[path] || notFound;

    main.innerHTML = '<div class="page-enter">' + page.render() + '</div>';
    document.title = "Upside.Zone — " + page.title;
    if (page.mount) page.mount();

    nav.querySelectorAll("a").forEach(function (a) {
      var active = a.getAttribute("data-route") === path;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

    closeMenu();
    window.scrollTo(0, 0);
    if (!firstLoad) main.focus({ preventScroll: true });
    firstLoad = false;
  }

  function closeMenu() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  window.addEventListener("hashchange", render);
  render();
})();
