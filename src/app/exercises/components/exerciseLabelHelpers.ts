import { ExerciseBodyPart, ExerciseType } from "@/api/types";

export function getBodyPartLabel(part: ExerciseBodyPart | string): string {
  switch (part) {
    case ExerciseBodyPart.CHEST:
      return "Chest";
    case ExerciseBodyPart.SHOULDER:
      return "Shoulder";
    case ExerciseBodyPart.BACK:
      return "Back";
    case ExerciseBodyPart.UPPER_BACK:
      return "Upper Back";
    case ExerciseBodyPart.LEGS:
      return "Legs";
    case ExerciseBodyPart.BICEPS:
      return "Biceps";
    case ExerciseBodyPart.TRICEPS:
      return "Triceps";
    case ExerciseBodyPart.CORE:
      return "Core";
    default:
      return part.charAt(0).toUpperCase() + part.slice(1);
  }
}

export function getExerciseTypeLabel(type: ExerciseType | string): string {
  switch (type) {
    case ExerciseType.WEIGHTS:
      return "Weights";
    case ExerciseType.TIMING:
      return "Timing";
    case ExerciseType.COUNTS:
      return "Counts";
    default:
      return type.charAt(0).toUpperCase() + type.slice(1);
  }
}
