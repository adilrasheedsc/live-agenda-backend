import mongoose from "mongoose";

const TopicSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: [true, "Session is required."],
    },

    topicName: {
      type: String,
      required: [true, "Topic name is required."],
      trim: true,
    },

    startTime: {
      // like 10:30 AM
      type: String,
      required: [true, "Start time is required"],
    },
    endTime: {
      // like 11:00 AM
      type: String,
      required: [true, "End time is required"],
    },

    topicType: {
      type: String,
      enum: [
        "Talk",
        "Debate",
        "Panel Discussion",
        "Oral Presentation",
        "E Poster Presentation",
        "Session Break",
        "Quiz",
      ],
      default: "Talk",
      required: [true, "Topic type is required."],
    },

    // Optional Faculty References
    facultyId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    moderatorId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    panelistId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    expertPanelistId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    // New Optional Faculty References
    debaters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    presentingCase: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    discussants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    expertUserComments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],

    expertComments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],
    expertInsights: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Topic = mongoose.models.Topic || mongoose.model("Topic", TopicSchema);

export default Topic;
