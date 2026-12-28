---
layout: page
title: Syllabus & Policies
permalink: /syllabus/
---
{%- comment -%}
  The course details at the top come from _data/course.yml, so they stay in
  sync with the homepage. Everything below them is plain Markdown.
{%- endcomment -%}
{% assign c = site.data.course %}

Course
: {{ c.code }} {{ c.title }} · {{ c.term }}

Class time
: {{ c.meeting }} · {{ c.room }}

Instructor
: {{ c.instructor.name }} · [{{ c.instructor.email }}](mailto:{{ c.instructor.email }})

Office
: {{ c.instructor.office }}

Office hours
: {% if c.instructor.office_hours %}{{ c.instructor.office_hours }} · {% endif %}[Book an appointment]({{ c.instructor.booking_url }})

Textbooks
: See [Required texts](/#required-texts) on the homepage. Other resources will be made available as needed.

Prerequisites
: {{ c.prereqs }}
{:.facts}



## On this page
{:.no_toc .toc-title}

* Contents
{:toc}

## Course description

This course explores human-computer interaction theory within the design framework of the user interface (UI). The material includes user-centered design principles, user research, prototyping and evaluation techniques, accessibility, ethical design, and the implementation of user interfaces. Human capabilities, including perception, attention, memory, motor skills, color, and errors, are discussed as the basis for design decisions.

Class time is mostly hands-on. Each reading day starts with a short lecture on the key ideas and moves into an activity where you apply them. Since design is a method of communication, you will also practice explaining and defending design decisions through critiques and presentations. A team project runs throughout the semester. Your team will interview real people, design an application for them, test it with users, then build and test a working version, using the theory as you learn it. Three exams test the theory individually.

## Learning goals

Upon completion of this course, a successful student will be able to:


1. **Explain** why an interface succeeds or fails, using the vocabulary of Norman, cognitive psychology, and the laws of UX
2. **Apply** interview and observation methods to learn what users need, and **synthesize** the results into personas, journey maps, and user stories
3. **Design** and prototype an interface in Figma that applies principles of perception, visual design, and accessibility
4. **Evaluate** an interface through heuristic evaluation and usability testing, and **prioritize** the problems found by severity
5. **Construct** a working front end for one or two tested user flows with HTML, CSS, JavaScript, and Flask, and **assess** its accessibility
6. **Analyze** interfaces for deceptive design patterns, and **critique** them in terms of a designer’s responsibility to users
7. **Justify** design decisions with evidence from research, testing, and course concepts, and **reflect** on your own contribution to a design team

## Materials and tools

### The one book to buy

Don Norman, *The Design of Everyday Things*, revised and expanded edition. This is the only book you need to purchase. We read Chapters 1 to 6 in the first three weeks.

### Free readings

Everything else is free. The O’Reilly books are available through the College’s O’Reilly subscription. Sign in with your College account.

| Short name | Reading |
| --- | --- |
| DWTMIM | Jeff Johnson, *Designing with the Mind in Mind*, 2nd edition |
| LoUX | Jon Yablonski, *Laws of UX*, 2nd edition |
| HWD | Tracy Osborn, *Hello Web Design* (No Starch, 2021) |
| DMMT | Steve Krug, *Don’t Make Me Think*, revision 4 |
| A4E | Laura Kalbag, *Accessibility for Everyone* |
| DPAT | Harry Brignull, *Deceptive Patterns* |
| NN/g | Nielsen Norman Group articles, including the 10 usability heuristics |

The schedule on the course website lists the exact chapters and sections for each day. When a day lists two readings, the first is primary. It is the basis for that day’s Plickers question, the lecture, and the exams. The second is supporting. Skim it for the activity.

### Software

All the software is free. You will set up each tool shortly before you need it, and the schedule on the course website says when.

| Tool | What it’s for |
| --- | --- | --- |
| GitHub | Team project repository and board |
| Figma (Education plan) | Prototyping |
| Chrome and its DevTools | Inspecting pages, checking contrast and color vision |
| WAVE browser extension | Accessibility checking |
| Python, Flask, and the course starter repository | Building your app |
| Copilot Chat (provided by the College) | Optional help with code, under the AI policy below |

You also need a Plickers card, which will be distributed in class. Bring it to every class to get attendance credit.

## Grading

Your final grade will be calculated as follows.

| Component | Weight | What it includes |
| --- | --- | --- |
| Exams | 50% | Three individual unit exams |
| Attendance | 10% | Taken at the start of every class (see the attendance policy) |
| Class participation | 15% | Your example of the day, five in-class peer critiques, and the individual setup assignments |
| Project deliverables | 25% | Thirteen team milestones and your individual report |

Note that the main purpose of class participation activities and project deliverable milestones is to give students opportunities to practice what they learn. It is through practice that you develop the skills and experience necessary for the field. Please consider the value of this work, and do not regard it solely as a grading source. With this in mind, the instructor will choose to grade a subset of assignments. The remaining subset may be graded partially or based on whether the work was submitted.

### Exams (50%)

Three exams will be given, one per unit. Exams carry the most weight because they show what you understand on your own. Each exam covers its own unit, although later units may build on earlier concepts and vocabulary.

### Attendance (10%)

Attendance is recorded with Plickers at the beginning of each class.

If you lose your Plicker card or forget to bring it to class, you will not be marked present for that day. If your card is lost, you can come to my office and I’ll print you another one, but I will not bring replacement Plicker cards to class for you. You can also [download a replacement Plicker card](https://assets.plickers.com/plickers-cards/PlickersCards_2up_LargeAnswers_1-40.pdf), but you will need to know your Plicker number.

### Class participation (15%)

- Example of the day (on your assigned date)
- Five in-class peer critiques
- User Inyerface reflection
- Course setup with GitHub
- Figma account with Education verification
- Zen Garden page
- Python, Flask, and the starter repository running

### Project deliverables (25%)

Most project work is team work. If an assignment does not explicitly mention working in groups, assume it is to be completed individually. When working in groups, it is essential that all members provide equitable contributions.


### Grading scale

This class uses the standard grading scale:

| Grade | Minimum |
| --- | --- |
| A | 93% |
| A- | 90% |
| B+ | 87% |
| B | 83% |
| B- | 80% |
| C+ | 77% |
| C | 73% |
| C- | 70% |
| D | 60% |
| F | below 60% |

### Pass/fail option

Students are permitted to elect the equivalent of four courses (in addition to Senior Independent Study) graded S/NC out of 32 courses required for graduation.  The minimum equivalent grade to earn S in courses graded S/NC is C-.  First-Year Seminar in Critical Inquiry may not be graded S/NC. Transfer students are permitted to have one-eighth of the courses remaining to be taken at Wooster graded S/NC. Courses taken S/NC are not permitted in the major department/program, in the minor department/program, nor in courses exceeding the number in the major or minor unless specific exceptions to this regulation are stated by individual departments/programs.

### Course drop

See the [College registrar's page](https://inside.wooster.edu/registrar/deadlines/) for academic deadlines on course drop dates. Students may withdraw from one course, up to 1.25 credits, at any time through the 12th week of classes, as long as their total remaining credits are 3.0 or above. This may be done without documentation of extenuating circumstances. Note that because federal government guidelines define courses as ‘attempted’ after 6 weeks, if a student withdraws from a course after 6 weeks, it will be noted as a ‘W’ on their transcript. 

## Course policies

### Attendance

This course is built around in-class activities, critiques, and testing sessions many of which cannot be made up outside class, so attendance matters. Attendance is taken at the start of every class, using Plickers. Failure to attend class entirely or arriving late after attendance is taken counts as an absence. The College of Wooster as an institution expects regular class attendance as it is necessary for students to achieve the essential learning objectives of their courses. A student may not miss more than 25% of class meetings through any combination of excused and unexcused absences. If this occurs, the instructor will notify Dean for Curriculum and Academic Engagement and Dean of Students for consultation, and is grounds for an F in the course. To maintain accurate attendance records, any absences (whether excused or unexcused) will be recorded. 

If you are unable to attend, I encourage you to check the course website and get notes from a classmate to catch up on missed materials. If there are changes to our class schedule, I will communicate to you in a timely manner to the best of my ability.

### Late Policy

Deadlines in this course are firm. Most assignments build on the one before, and the feedback I give on each milestone is what your team uses for the next step. Late work earns no credit, but it is still required: you must complete and submit it, because the final project likely depends on it. If everyone in class is provided an extension and your work is submitted before that time, you will receive credit.

### Technology

Our class works best when integrating technology with our learning. I encourage you to bring your laptop to class each day to enable, rather than distract from, our learning and community building. Handwritten notes are fine as well, but a laptop will be used when writing code and submitting most critiques. Bring your laptop charged and ready every day. 

Phones and headphones however are not permitted during class. Use of a phone or headphones during class prevents you and possibly others from focusing on the material, so you will be asked to put the device(s) away. You may only use a phone if it is needed for two-factor authentication, otherwise these devices should remain in your bags or pockets at all times.

### Communication

Communication is the key to success. Contact me as soon as possible if you are struggling with material or if a conflict arises. The best way to contact me outside of class by coming to my office hours or via email – include the class number and section in the subject line. **I respond to email during the hours of 8-4pm on weekdays. You should allow at least 48 hours response time for any communication.** I usually respond faster than that, but you should not count on it. Please keep this in mind when contacting me late at night or over the weekend.

### Accommodations

Your success in this class is important to me. We all need accommodations to learn effectively. If there are aspects of this course that prevent you from learning or exclude you, please let me know as soon as possible. You do not need to share specifics, but we can work together to develop strategies to meet both your needs and the requirements of the course, and to identify specific resources that may assist you.

### Names and pronouns

All people have the right to be addressed and referred to in accordance with their personal identity. We include pronoun introductions to avoid gender-based assumptions and to ensure that the correct pronoun is used when referring to you. I will do my best to address and refer to all students by the names and pronouns shared in class, regardless of what is listed on the roster, and I support classmates doing so as well.

In this class, we will have the chance to indicate the name that you would like to be called and, if we choose, to identify pronouns with which we would like to be addressed. The name and pronoun(s) that you use may change and, if they do, please let us know you would like us to change how we address you. You can [learn more about changing this information and what systems it affects on the College website](https://inside.wooster.edu/sgi/name/).

### Academic Integrity and Conduct

You are expected to know and abide by the rules of the institution as described in The Scot’s Key and the [Handbook of Selected College Policies](https://inside.wooster.edu/academic-affairs/policies/). Dishonesty in any of your academic work is a serious breach of the Code of Academic Integrity and is grounds for an F in this course. Such violations include turning in another person’s work as your own, sharing code, copying from any source without proper citation, and violating expectations for a group project. You may discuss ideas with your peers. However, sharing your code or accepting code from other students is prohibited unless explicitly stated otherwise. Exams and individual assignments are your own work.

For this class to be effective, you must be an active learner. You are expected to contribute to each class session. This includes arriving on time, actively working on the in-class activity, asking questions, and answering others' questions. Students that are successful in this course are those who are responsible in their preparation. This means reading the assigned chapters, checking the course website for updates and upcoming deadlines, and completing assignments in a timely manner.

Behavior that is discouraged includes but is not limited to disrespectful interactions such as yelling/cursing, intolerant language, tardiness, and misuse of technology for purposes unrelated to the class. Students who don't abide by my standards of classroom interaction and who engage in behaviors that disrupt and distract in the learning environment will be subject to the procedures laid out in Scot's Key.


#### AI Use Policy: you design, AI may help you build

This is the course’s AI policy under the College’s academic integrity guidelines. Unless instructions for a specific activity or assignment explicitly say otherwise, the following rules apply.

You may use AI tools to help implement your team’s design: writing or explaining HTML, CSS, JavaScript, and Flask code, debugging, and generating sample data. AI use is optional, and you will never need a paid tool. The College provides Copilot Chat to every student.

You may not use AI for research assignments or for your design decisions. Do not use AI to plan or conduct interviews, analyze or summarize interview or testing notes, generate personas, stand in for test participants, or draw findings from your research. Your personas, journey maps, user stories, sketches, Figma designs, and testing findings must be your own work. The words in your interface (labels, buttons, instructions, error messages) are design decisions too, and your team must write them. Placeholder images or icons are fine from any source, including AI or stock photo sites, as long as each one is clearly marked as a placeholder and its source is credited.

When you use AI, you are responsible for its output:

- **Understand it.** Any team member may be asked to explain any part of the project’s code. Code no one on the team can explain will be treated as not your work.
- **Check it against your design.** AI output must match your tested design. AI doesn’t replace it.
- **Check it for accessibility.** AI often produces markup that looks right but isn’t, such as generic `div` elements instead of semantic ones, missing labels, or misused ARIA. Run WAVE and a keyboard check on AI-assisted code before you submit it.
- **Disclose it.** Each project deliverable includes a short note on how the team used AI: what for, which tool, and what you changed. Undisclosed AI use is an academic integrity issue. Disclosing a use this policy prohibits does not make it acceptable. Only disclosed use that follows this policy is permitted.

Never put interview notes, test recordings, or anything that could identify a participant into an AI tool.

AI is not permitted on exams or individual assignments, including the Zen Garden page, which builds HTML, CSS, and accessibility skills.

### Conflicts with academic responsibilities

When conflicts arise between academic commitments and complementary programs (including athletic, cultural, educational, and volunteer activities), students, faculty, staff, and administrators all share the responsibility of minimizing and resolving them. The College expects students to give the highest priority to their academic responsibilities. As a student you have the responsibility to inform me of potential conflicts as soon as you are aware of them, and to discuss and work with me to identify alternative ways to fulfill your academic commitments without sacrificing the academic integrity and rigor of the course.

## MCS Department

The College of Wooster is committed to inclusive excellence in undergraduate education, and our department seeks to actively foster a welcoming learning environment in which diversity and individual differences are valued, respected, and celebrated. Diversity comes in many forms, including but not limited to, race, color, national origin, ancestry, sex, gender identity and expression, sexual orientation, socioeconomic status, religion, age, and physical and/or mental abilities. The diversity that students and staff bring to the classroom is an invaluable resource, strength, and benefit to everyone at the College of Wooster. As such, we are vigilant and attentive about issues of diversity, equity, and inclusion in the classroom. Expressions or actions disparaging others are contrary to the mission of the department and will not be tolerated.

## College Resources

### Title IX

The College is committed to fostering a campus community based on respect and nonviolence. To this end, we recognize that all Wooster community members are responsible for ensuring that our community is free from discrimination, gender bias, sexual harassment, and sexual assault. In accordance with Title IX, Wooster is legally obligated to investigate incidents of sexual harassment and sexual assault that occur on our campus. Faculty who become aware of an incident of sexual violence, including harassment, rape, sexual assault, relationship violence, or stalking, are required by law to notify Wooster’s Title IX Coordinator. The purpose of this disclosure is to ensure that students are made aware of their reporting options and resources for support. For more information about your rights and reporting options at Wooster, including confidential and anonymous reporting options, please visit the [College's Non-Discrimination Policy page](https://wooster.edu/nondiscrimination).

### Discriminatory or Bias-Related Harassment Reporting

The College is committed to promoting its mission of inclusivity and equity in all aspects of the educational enterprise. This commitment extends to all rights, privileges, programs and activities, including housing, employment, admissions, financial assistance, and educational and athletic programs at the College. The College’s Bias Incident Reporting Process is designed to effectively respond to bias concerns raised by faculty, students, staff, alumni and visitors to the College. If you or someone you know are the victims of bias, you can [file a report](https://cm.maxient.com/reportingform.php?CollegeofWooster&layout_id=60) (may choose to identify yourself or not).

### Hazing

Hazing is rooted in violence and is exercised through the use of power and control by one individual or group, who are perceived to occupy leadership roles over others. Ohio State Senate Bill 126, informally known as Collin’s Law, mandates that we report and track all instances of alleged hazing. You can review the policy on hazing in the Scot’s Key. If you become aware of an incident of hazing, you can [file a report](https://cm.maxient.com/reportingform.php?CollegeofWooster&layout_id=21).

### Basic Needs

We learn as whole people. To learn effectively, you must have basic security: a roof over your head, a safe place to sleep, enough food to eat. If you have trouble with any of those things or need assistance obtaining the course materials, including technology, for this or other classes, please talk with me or with staff in the Dean of Students (DoS) office ([dos@wooster.edu](mailto:dos@wooster.edu), (330) 263-2545, Lowry Center 2nd Floor). There is an [application for Emergency Funding](https://cm.maxient.com/reportingform.php?CollegeofWooster&layout_id=43) through the DoS office—drawn from a fund started by Wooster alums—to assist students who encounter a personal financial crisis during their time at the College. Please note that funding is limited, but we will do our best to find ways to support you.

### Wellbeing

Contact (24/7): (330) 263-2319, or [visit the Wellness Center website](https://inside.wooster.edu/health/).

The College of Wooster is committed to supporting the wellbeing of our students. During the course of their academic careers, students experience challenges that may interfere with their learning & health (both physical and mental), including but not limited to: strained relationships, adjusting to a new environment, chronic worrying, persistent sadness or loss of interest in enjoyable activities, family conflict, grief and loss, domestic violence, unwanted sexual experiences, difficulty concentrating, drug/alcohol problems, significant changes in eating and sleeping patterns, microaggressions, challenges with organization, procrastination and/or lack of motivation. Counseling Services at the Longbrake Student Wellness Center is a free and confidential resource providing short-term counseling and connections to community agencies for students needing longer-term or specialized resources. You can make an appointment by calling (330) 263-2319 between 8:30am-4:30pm during weekdays, [using the online form](https://nexty-patient.lumahealth.io/survey?patientFormTemplate=6a57f1300701f03b2fd49382&user=66df36d31b8750c4875383fc), or emailing [Student_Wellness_Center@wooster.edu](mailto:Student_Wellness_Center@wooster.edu). You can also find helpful resources on the [Counseling Services website](https://inside.wooster.edu/health/counseling/). 

If you or a friend is in crisis, please call Campus Safety at (330) 287-3333 or the Suicide and Crisis Lifeline (988, available 24 hours) or connect with the Crisis Text Line by Texting “4HOPE” to 741-741.
* For financial concerns: Dean of Students Office, [dos@wooster.edu](mailto:dos@wooster.edu)  (330) 263-2545, [DoS website](https://inside.wooster.edu/dean-of-students/)
* For safety concerns: Campus Safety (330) 263-2590 or [cow-security@wooster.edu](mailto:cow-security@wooster.edu), [Campus Safety website](https://inside.wooster.edu/safety/). In the case of an emergency, call: (330) 287-3333


## We’re all human

Let’s all practice empathy, kindness, and understanding, toward each other and ourselves. Although every effort has been made to make this syllabus as complete as possible, changes may occur regarding the course schedule, grading, assignments, and office hours. I reserve the right to change this syllabus and other course resources if necessary. Any changes will be communicated promptly.
