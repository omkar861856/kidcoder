import React from 'react';
import Navbar from '@/components/Navbar';
import styles from './Guide.module.css';
import { Book, Code, Heart, Target, Lightbulb, TrendingUp, Users, Presentation } from 'lucide-react';
import Link from 'next/link';

export default function GuidePage() {
  return (
    <div className={styles.pageContainer}>
      <Navbar />

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <h3>Table of Contents</h3>
          <ul className={styles.tocList}>
            <li><a href="#intro">Intro to Coding</a></li>
            <li><a href="#why-code">Why Learn to Code?</a></li>
            <li><a href="#why-tynker">Why Tynker?</a></li>
            <li><a href="#getting-started">Getting Started</a></li>
            <li><a href="#deep-dive">Taking a Deeper Dive</a></li>
            <li><a href="#at-home">Coding at Home</a></li>
            <li><a href="#growth">How Coding Helps Kids Grow</a></li>
            <li><a href="#school">Add Coding to Your School</a></li>
          </ul>
        </aside>

        <main className={styles.content}>
          <div className={styles.hero}>
            <h1>CODING for KIDS</h1>
            <p>A guide to empowering children through programming skills by Tynker</p>
          </div>

          <section id="intro" className={styles.section}>
            <h2><Book color="var(--primary)" /> Intro to Coding</h2>
            <h3>What Is Coding?</h3>
            <p>
              There’s been a lot of discussion around coding lately, but it can be hard to figure out exactly what it means to code and how it plays a role in your child’s future. Coding (or computer programming), is the process of providing instructions to a computer so it performs a specific task. You may have heard of popular text languages like Java, Python, or Ruby, but even kids can easily learn to code using a visual block language like Tynker!
            </p>
            <p>
              Why is coding so important? Believe it or not, we rely on code in the technology we use every day – our mobile phones, thermostats, televisions, cars, and even the device you’re using to read this wouldn’t exist without code.
            </p>

            <h3>What Can My Child Do With Code?</h3>
            <p>
              In addition to the many practical and innovative uses for code in today’s world, it is also a creative medium. With a coding education, your child can use their new skills to create almost anything they imagine! Make Apps & Games, Create Animations, Mod Minecraft, Control LEGO®, Fly Drones, Explore STEM.
            </p>
          </section>

          <section id="why-code" className={styles.section}>
            <h2><Target color="var(--secondary)" /> Why Should My Child Learn to Code?</h2>
            <p>
              When it comes to preparing your child for the future, there are few better ways to do so than to help them learn to code. Coding can help your child develop academic skills applicable to any grade level, in addition to building critical life skills like organization, perseverance, and problem solving.
            </p>
            
            <h3>Improves Academic Performance</h3>
            <p>
              It’s been proven that learning to code reinforces math skills, helping kids visualize abstract concepts and apply math to real-world situations. It also teaches logical communication, strengthening both verbal and written skills. Learning to code means learning a new language!
            </p>
            
            <h3>Develops Important Life Skills</h3>
            <p>
              Coding is a basic literacy in the digital age. It’s important for your child to understand and be able to innovate with the technology around them. As your child writes more complicated code, they’ll naturally develop life skills like focus and organization. It also develops resilience – when kids code, they learn that it’s ok to fail and improve. There’s no better way to build perseverance than working through challenges like debugging code!
            </p>

            <h3>Prepares Your Child for the Future</h3>
            <div className={styles.statBox}>
              $98,260
              <div style={{ fontSize: "1.2rem", fontWeight: 600 }}>Median salary of a Software Developer</div>
            </div>
            <p>
              In today’s rapidly evolving digital world, it’s more important than ever that your child has the skills they need to adapt and succeed. Jobs are quickly becoming automated, and half of today’s highest-paying jobs require some sort of coding knowledge.
            </p>
            <blockquote className={styles.quote}>
              "I think basically every job in the future is going to have to require some part of coding!"
              <cite>– Scout, Student in Australia</cite>
            </blockquote>
          </section>

          <section id="why-tynker" className={styles.section}>
            <h2><Heart color="var(--accent)" /> Why Tynker?</h2>
            <p>
              Our award-winning creative computing platform helps kids develop computational thinking and programming skills in a fun, intuitive, and imaginative way. As they’re guided through interactive game-based courses, kids quickly learn fundamental programming concepts.
            </p>

            <h3>Interest-Driven & Game-Based Learning</h3>
            <p>
              Tynker’s scaffolded curriculum is organized around interest-driven learning. It’s a simple philosophy that means kids who already love to play with LEGO® or Barbie® will be more inclined by the chance to integrate Tynker with those interests. Kids build mini-games, solve puzzles, create coding projects, complete daily missions, earn exciting badges, and unlock new characters.
            </p>

            <h3>Seamless Advancement to Text Coding</h3>
            <p>
              Tynker introduces kids to coding with simple visual blocks. This technique allows young makers to learn the fundamentals of programming and create incredible projects without the frustrations of syntax. Whenever they’re ready, kids can start experimenting in those same block-based activities by switching between visual and text code blocks. 
            </p>
          </section>

          <section id="getting-started" className={styles.section}>
            <h2><Code color="var(--primary)" /> Getting Started</h2>
            <p>
              Tynker’s game-based learning environment makes it easy for your child to learn to code! Your child will begin by using Tynker’s visual blocks to learn fundamental programming concepts through self-guided game-based activities, then graduate to text coding languages like JavaScript, Python, and Swift.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
              <Link href="/">
                <button className="btn">Try Coding Now!</button>
              </Link>
            </div>
          </section>

          <section id="deep-dive" className={styles.section}>
            <h2><TrendingUp color="var(--secondary)" /> Taking a Deeper Dive</h2>
            <p>
              The best way to help your child learn to code is to treat it like any other extracurricular activity – make a habit out of it! Building a habit can take a little time, but once your child integrates coding into their daily schedule, you will see their learning accelerate and their engagement skyrocket.
            </p>
            <h3>Make Screen Time Productive</h3>
            <p>
              We all love a little bit of mindless screen time now and then, but kids have an immense capability to learn and create that needs to be explored. A good rule of thumb for leveraging your child’s screen time is to find ways to focus on “making” rather than simply “playing.” When kids are playing, they’re following predetermined paths. When they’re making, kids pave those paths.
            </p>
            <blockquote className={styles.quote}>
              "There’s a difference between passively just absorbing something and then actively engaging with it."
              <cite>– Stephanie, Maker's mother</cite>
            </blockquote>
          </section>

          <section id="at-home" className={styles.section}>
            <h2><Users color="var(--accent)" /> Explore Tynker’s Community</h2>
            <p>
              What happens when more than 60 million kids share coding projects with one another in a supportive and collaborative space? A whole lot of fun – and loads of teaching, sharing, and supporting! Using Tynker’s tools, kids have embraced the ability to truly create anything in their imagination. Kids use Tynker to share what’s on their mind, teach others skills, make games to share, and even create educational math activities.
            </p>
            <blockquote className={styles.quote}>
              "When she posted her first coded game, she was amazed by the number of views she garnered within a few days... it encouraged her to continue coding other games."
              <cite>– Tynker Parent</cite>
            </blockquote>
          </section>

          <section id="growth" className={styles.section}>
            <h2><Lightbulb color="var(--primary)" /> How Coding Helps Kids Grow</h2>
            <h3>Improve Writing Abilities</h3>
            <p>
              Writing a script in a story-based game forces kids to think through the exact details and consequences of how their characters act. They can’t be vague – they have to hone their ideas, an important skill that takes practice. Coding reduces the "blank page" syndrome by providing multiple starting points like a visual character.
            </p>

            <h3>Strengthen Math Performance</h3>
            <p>
              Coding helps kids visualize abstract concepts. When students create or debug a program, they practice solving problems. Kids naturally apply conditional logic, calculate angles within geometric shapes, and calculate wait times without even realizing they're using math!
            </p>

            <h3>Develop Creativity</h3>
            <p>
              Creative thinking begins with a questioning mindset. Programming encourages kids to experiment, question assumptions, make mistakes and learn from them. The left hemisphere logic runs the code, while the right hemisphere creativity designs the story. Steve Jobs built Apple on this marrying of "art with science".
            </p>
            
            <h3>Start Early: Girls Who "Make" Choose STEM</h3>
            <p>
              The popularity of “DIY” and the Maker Movement are creating a generation of girls and women who show just as much interest as boys in making, inventing, and solving problems through technology. Tynker is a popular coding platform for girls because of its fun and easy approach. Let’s inspire more young makers to create with code and get more girls and boys to choose STEM.
            </p>
          </section>

          <section id="school" className={styles.section}>
            <h2><Presentation color="var(--secondary)" /> Add Coding to Your School’s Curriculum</h2>
            <p>
              Coding at home is a great start, but most of us want to see computer science taught to our children at school, too! Parents can lead the movement to bring coding to schools.
            </p>
            <p>
              If your school is new to coding, there are plenty of free resources to get started – even for teachers without a computer science background! One quick way to get started is with Hour of Code tutorials. You can help organize an Hour of Code for your child’s school or your community to demystify the concept of programming.
            </p>
            
            <div style={{ marginTop: "3rem", padding: "2rem", background: "var(--bg-color)", borderRadius: "24px", textAlign: "center" }}>
              <h3>Ready to start the coding journey?</h3>
              <p style={{ marginBottom: "1.5rem" }}>
                Head back to our homepage to test out Robo-Buddy and our Magic HTML Studio!
              </p>
              <Link href="/">
                <button className="btn btn-secondary">Start Coding!</button>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
