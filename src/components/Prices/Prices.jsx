import CallTextBtns from '../CallTextBtns/CallTextBtns';
import './Prices.css';

export default function Prices() {
    return (
        <section id="prices">
            <div className="prices-inner container">
                {/* <h3>Pricing</h3> */}
                <h3>Winter Special!</h3>
                <div className="price-grid">
                     <article className="price-card">
                        <div className="price-desc">
                            <p className="price-value">$399</p>
                        </div>
                        <div className="price-copy">
                            <p className="price-copy-title">What's Included:<br/><br/></p>
                            
                                <p>SSI Digital Open Water Kit.<br/><br/></p>
                                <p>Pro Tips and Tricks.<br/><br/></p>
                                <p>One class session and 3 separate pool sessions (3 hours each: the sweet spot!) over four days.<br/><br/></p>
                                <p>Peak performance buoyancy sessions and dive computer theory and application explained<br/><br/></p>
                                <p>We'd add Nitrox this but it's information overload during the 4 learning days. A better solution, a sign up special, for $50 more, add on a Nitrox course and attend the first Tuesday, 7-9pm, of any month. Additional time for additional training; not a cram it in during open water learning kind of thing.<br/><br/></p>
                           
                        </div>
                    </article>
                    {/* <article className="price-card">
                        <span className="price-label">Base</span>
                        <div className="price-desc">
                            <p className="price-value">$399</p>
                            <p className="price-tagline">“Just the facts please, I'll take it from there!”</p>
                        </div>
                        <div className="price-copy">
                            <p className="price-copy-title">What's Included:</p>
                            <ul>
                                <li>Padi eLearning</li>
                                <li>3 pool sessions on Friday, Saturday, and Sunday</li>
                                <li>4 Lake Certification dives on following Saturday and Sunday per schedule</li>
                            </ul>
                        </div>
                    </article>

                    <article className="price-card">
                        <span className="price-label">Deluxe</span>
                        <div className="price-desc">
                            <p className="price-value">$499</p>
                            <p className="price-tagline">“I want more”</p>
                        </div>
                        <div className="price-copy">
                            <p className="price-copy-title">What's Included:</p>
                            <ul>
                                <li>Everything in Base</li>
                                <li>Pro tips and tricks</li>
                                <li>Peak Performance Buoyancy (PPB)</li>
                                <li>Dive computers explained</li>
                            </ul>
                            <p className="price-copy-note">Pool sessions and Lake dives get the added bonus of PPB sessions as well.</p>
                        </div>
                    </article>

                    <article className="price-card">
                        <span className="price-label">Platinum</span>
                        <div className="price-desc">
                            <p className="price-value">$599</p>
                            <p className="price-tagline">“I want more and I'd prefer not to schlep”</p>
                        </div>
                        <div className="price-copy">
                            <p className="price-copy-title">What's Included:</p>
                            <p>Everything in Deluxe, plus Concierge Equipment Service</p>
                            <p className="price-copy-note">A fancy way of saying we move all shop gear to and from the lake for you. It's staged and ready when you arrive, just leave it disassembled on the boat bench when you're done. Sometimes it's just nice not to schlep.</p>
                        </div>
                    </article> */}
                </div>
                <div className='centerOther'>Local Open Water Evaluation Option: $250 if you would rather do your four "evaluative dives" locally  rather than abroad on your trip. Fee includes Tank, BCD, Regulator, Weights, and Wetsuit</div>
                <div className='centerOther'>Finish up ON YOUR TRIP in the Winter and Spring! You're likely headed somewhere with clear and 80+ degree water. This is the most common way to get certified. We'll teach you how to dive, you'll prove it on your trip, comfortably! <br/><br/>
If you don't have a trip planned, we are happy to help you plan one or help you finish up locally when conditions are acceptable. Call for even more detail if you prefer!<br/><br/>
What you don't want is the 6' visibility and 55 degrees locally in the Winter and Spring months.
<br/><br/>
We offer the certification dives locally from June 1-Nov 1 because the local water temperature is nice then. Outside of those dates, it's miserable and not worth your time and money. Trust us, we've been doing this for 30 years, and somewhere around year 2 we realized that local lake diving for Open Water students in November-May months is no bueno!!
<br/><br/>
Remember! If you need personal gear (mask, snorkel, fins, and boots), and most of you do, you get $50 back from the course fee that you may apply to that purchase when you buy all four!
<br/><br/>
Additonally, students also receive a 10% Student Discount on those purchases as well.
<br/><br/>
You get safe comfortable gear and a well paced course at a great price!</div>
                <CallTextBtns />
            </div>
        </section>
    )

}