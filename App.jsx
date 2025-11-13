import React from 'react'


{/* HIGHLIGHTS */}
<section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="p-6 rounded-2xl bg-white/3 border border-white/6 flex items-start gap-4">
<div className="text-orange text-2xl font-bold">01</div>
<div>
<div className="font-semibold">Hardened Avionics</div>
<div className="text-sm text-white/60">Ruggedized hardware with EMI mitigation and environmental sealing for continued operation in extreme conditions.</div>
</div>
</div>


<div className="p-6 rounded-2xl bg-white/3 border border-white/6 flex items-start gap-4">
<div className="text-orange text-2xl font-bold">02</div>
<div>
<div className="font-semibold">Secure Comms</div>
<div className="text-sm text-white/60">End-to-end encrypted links and anti-jam capabilities to ensure mission integrity.</div>
</div>
</div>


<div className="p-6 rounded-2xl bg-white/3 border border-white/6 flex items-start gap-4">
<div className="text-orange text-2xl font-bold">03</div>
<div>
<div className="font-semibold">Proven Reliability</div>
<div className="text-sm text-white/60">Tested through exhaustive CI and hardware-in-the-loop validation cycles for operational confidence.</div>
</div>
</div>
</section>


{/* CONTACT / FOOTER */}
<section id="contact" className="mt-12 bg-white/2 border border-white/6 rounded-2xl p-8">
<div className="md:flex md:items-center md:justify-between">
<div>
<h4 className="text-lg font-bold">Contact VyomGarud</h4>
<p className="mt-2 text-white/60">For procurement, partnerships, or technical inquiries — reach out and our team will respond promptly.</p>
</div>
<form className="mt-6 md:mt-0 flex gap-2" onSubmit={(e)=>{e.preventDefault(); alert('Thank you — form submission mocked for demo.')}}>
<input required placeholder="Your email" type="email" className="px-4 py-3 rounded-xl bg-white/4 border border-white/6 placeholder:text-white/50" />
<Button type="submit">Request Info</Button>
</form>
</div>


<footer className="mt-6 text-white/50 text-sm flex items-center justify-between">
<div>© {new Date().getFullYear()} VyomGarud — All rights reserved.</div>
<div className="flex gap-4">
<a className="hover:text-white">Privacy</a>
<a className="hover:text-white">Terms</a>
</div>
</footer>
</section>


