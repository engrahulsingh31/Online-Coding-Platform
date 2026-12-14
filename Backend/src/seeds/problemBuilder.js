function buildProblem({
  problemNumber,
  title,
  difficulty,
  tags,
  subTags = [],
  description,
  constraints = [],
  hints = [],
  editorial = "",
  timeComplexity = "",
  spaceComplexity = "",
  visible,
  hidden,
  cppStart,
  cppSol,
  javaStart,
  javaSol,
  jsStart,
  jsSol,
}) {
  return {
    problemNumber,
    title,
    difficulty,
    tags,
    subTags,
    description,
    constraints,
    hints,
    editorial,
    timeComplexity,
    spaceComplexity,
    visiableTestCase: visible,
    hiddenTestCase: hidden,
    startcode: [
      { language: "C++", initialcode: cppStart.trim() },
      { language: "Java", initialcode: javaStart.trim() },
      { language: "JavaScript", initialcode: jsStart.trim() },
    ],
    referenceSolution: [
      { language: "C++", completeCode: cppSol.trim() },
      { language: "Java", completeCode: javaSol.trim() },
      { language: "JavaScript", completeCode: jsSol.trim() },
    ],
  };
}

module.exports = { buildProblem };
