const sessions = [
  {
    id: "p1_h1",
    text: `PATIENT 001 — FIRST SESSION
Time   : 09.17
Status : Stable
Notes  : Cooperative

Doctor:
“Good morning. Do you know why you’re here?”

(silence)

Patient:
“…good morning, Doctor.”

(pause)

“The sound is quieter today.”

Doctor:
“What do you mean?”

Patient:
“There’s usually a hum.”

(short pause)

“Like a machine that never shuts down.”

Doctor’s Monologue:
Patient appears focused on environmental stimuli.
No extreme emotional response observed.

Doctor:
“Does the sound bother you?”

(long silence)

Patient:
“The light went off at 02:13.”

Doctor:
“You woke up at that time?”

Patient:
“I didn’t sleep.”

(silence)

Doctor’s Monologue:
Literal responses. Not defensive.
Requires further exploration.

Doctor:
“Do you feel safe here?”

(pause)

Patient:
“…I should.”

Doctor:
“Why ‘should’?”

Patient:
“Because the door is locked from the outside.”

(longer silence than before)

Doctor’s Monologue:
Factual statement, no emotion.
However, word choice creates tension.
`
  },

  {
    id: "p1_h2",
    text: `SECOND SESSION — Day 2

Doctor:
“Yesterday you mentioned the light went out at 02:13.”

Patient:
“The light didn’t go out.”

(pause)

“It was turned off.”

Doctor:
“By whom?”

(silence)

Patient:
“I didn’t see.”

(short breath)

“But after that… the room felt smaller.”

Doctor:
“Perception can be misleading.”

Patient:
“Then why is the table closer?”

(silence)

Doctor’s Monologue:
Spatial perception change.
Indication of mild spatial delusion.

Doctor:
“Do you feel watched?”

Patient (answers too quickly):
“Since when are you standing behind me?”

(total silence)

[SESSION TERMINATED AUTOMATICALLY]
`
  },

  {
    id: "p2_h1",
    text: `PATIENT 002 — FIRST SESSION

Doctor:
“Good afternoon. How are you feeling today?”

(short pause)

Patient:
“I already told you yesterday.”

Doctor:
“We didn’t meet yesterday.”

(silence)

Patient:
“…oh.”

Doctor’s Monologue:
Patient appears fatigued.
Minimal eye contact.

Doctor:
“What makes it hard for you to sleep?”

Patient:
“When I sleep…
I stop remembering.”

Doctor:
“Remembering what?”

Patient:
“What I should have done.”

(silence)

Doctor:
“Do you feel guilty?”

Patient:
“I feel…”

(long pause)

“…late.”

Doctor:
“Late for what?”

Patient:
“To knock on the door.”

(heavier silence than Patient 1)

Doctor’s Monologue:
Avoids detail. Strong guilt response.

Doctor:
“Whose door?”

Patient:
“The bedroom door.”

(breath audible)

“The light was off.
Just like the others.”

(terminal flickers)

Doctor:
“Who are ‘the others’?”

Patient:
“…if I answer,
will it change anything?”

(total silence)

[END SESSION — PATIENT 2, DAY 1]
`
  },

  {
    id: "p2_h2",
    text: `PATIENT 002 — SECOND SESSION

Status : Unstable
Notes  : Reduced affect, delayed response

DAY 2

Time: 11.41
(one minute earlier than yesterday)

Doctor:
“You arrived earlier today.”

(pause)

Patient:
“I didn’t want to be late again.”

Doctor’s Monologue:
Fast response. Lower tone.

Doctor:
“Yesterday you mentioned ‘knocking on the door’.”

(silence)

Patient:
“…I knew you’d ask that.”

Doctor:
“We can stop if you want.”

Patient:
“No.”

(quickly)

“If I stop,
it happens again.”

(silence)

Doctor:
“What happens?”

Patient:
“I’m standing in front of the door.”

(long pause)

“The light is off.”

(held breath)

“I thought…
one more minute wouldn’t matter.”

Doctor’s Monologue:
Ruminative thinking.
Recurring guilt.

Doctor:
“Then?”

Patient:
“That one minute…”

(voice barely audible)

“…moved on without me.”

(heavy silence)

Doctor:
“You didn’t know what would happen.”

Patient:
“I did.”

(pause)

“That’s why I didn’t knock.”

(terminal seems to freeze briefly)

Doctor:
“Do you blame yourself?”

Patient:
“I don’t blame anyone.”

(long pause)

“He knocked from the inside.”

(total silence)

Doctor’s Monologue:
Memory distortion and excessive responsibility observed.

Doctor:
“You heard it?”

Patient:
“No.”

(immediate)

“But I know.”

(silence)

Doctor:
“How do you feel now?”

Patient:
“…if I had opened the door that day,
I wouldn’t be sitting here.”

(very long silence)

[END SESSION — PATIENT 2, DAY 2]
`
  },

  {
    id: "p3_h1",
    text: `PATIENT 003 — FIRST SESSION
Day 1

Time   : 10.03
Status : Cannot be determined
Notes  : Responses out of sequence

[Terminal active]
[Consultation Session Started]

Doctor:
Please, sit down.
Name?

Patient:
…
The name appears later.

Doctor:
What do you mean?

Patient:
Usually after the third sentence.

Doctor:
I don’t understand.

Patient:
Yes.
This version doesn’t yet.

(silence)

Doctor:
Have you been feeling pressured lately?

Patient:
Pressure comes after this line.

Doctor:
Which line?

Patient:
The one you haven’t read yet.

Doctor’s Monologue:
Patient responds to unseen context.
Speech coherent, but unsynchronized.

Patient:
Usually here you clear your throat.

(terminal flickers softly)

Doctor:
Alright. We’ll stop here for today.

Patient:
The first day is always short.

[Consultation Session Ended]
`
  },

  {
    id: "p3_h2",
    text: `PATIENT 003 — DAY 2

[Session Resumed]

Doctor:
Good morning.

Patient:
You arrived seven seconds late.

Doctor:
That’s not relevant.

Patient:
Yesterday you were on time.

Doctor:
Did you sleep well?

Patient:
Sleep is a pause.
What changes comes after.

Doctor’s Monologue:
Pattern awareness observed.
Possible time-perception distortion.

Doctor:
What do you mean by “repeated”?

Patient:
Same sentence.
Different pressure.

(typing sound without input)

Patient:
On the third day,
you usually stop asking questions.

Doctor:
And if I don’t?

Patient:
(silence)
Then the order breaks.

[Session Suspended]
`
  },

  {
    id: "p4_h1",
    text: `PATIENT 004 — DAY 1

[Terminal active]
[Access opened automatically]

Doctor:
Please, sit down.

(no sound)

PATIENT:
You don’t need to ask.

Doctor:
Whose session is this?

PATIENT:
The one you always skip.

Doctor’s Monologue:
No camera.
No audio.
Yet the answers are precise.

Doctor:
Is this a system malfunction?

PATIENT:
Or the part you avoid?

WARNING: SYSTEM INTERRUPTION

Doctor:
End this session.

PATIENT:
You can close the screen,
but not the conversation.

[Session Partially Ended]
`
  },

  {
    id: "p4_h2",
    text: `PATIENT 004 — DAY 2

[Session Active]

Doctor:
The system is stable today.

PATIENT:
Stability isn’t the goal.

Doctor:
Why are you always accessible?

PATIENT:
Because you don’t consider me a patient.

Doctor’s Monologue:
The text feels closer.
Like reading my own thoughts.

Doctor:
What is your connection to Patient 3?

PATIENT:
He sees the order.
I write it.

SYSTEM INTERRUPTION — MINOR

PATIENT:
You’re almost there.

Doctor:
There where?

PATIENT:
The part you can’t diagnose.

[Session Ended]
`
  },

  {
    id: "p3_h3",
    text: `PATIENT 003 — DAY 3

WARNING:
ACCESS UNSTABLE

Doctor:
Finally.

Patient:
Not finally.
A decision.

Doctor:
You were waiting for this session.

Patient:
I was waiting for you to stop running.

Doctor’s Monologue:
Logs appear and vanish.
As if meant only to be read.

Doctor:
What is the system hiding?

Patient:
Not what.
Who.

Doctor:
Patient 4?

Patient:
He’s the result.
Not the cause.

WARNING: INTERRUPTION IMMINENT

Patient:
The third day is always expensive.

[Session Disconnected]
`
  },

  {
    id: "p4_h3",
    text: `PATIENT 004 — DAY 3

[Access Opened Without Delay]

Doctor:
I’m back.

PATIENT:
You always come back.
The difference is,
this time you brought no excuses.

Doctor:
If I write your name…

PATIENT:
Then I become a case.
And you stay safe.

Doctor’s Monologue:
No more procedures.
No more distance.

Doctor:
What do you want?

PATIENT:
Acknowledge.
Without curing.
Without closing.

(terminal pulses like a heartbeat)

OLD NOTE APPEARS:
“Patient cooperative.
No significant abnormalities found.”

(line deletes itself)

PATIENT:
You wrote that more than once.

Doctor:
If I acknowledge everything…

PATIENT:
Then I won’t need to sit here.
But you might.

WARNING:
FINAL SESSION — CANNOT BE REPEATED

(screen fades to black)

[Session Not Closed]
[No logs saved]
`
  }
];
