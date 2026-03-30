'use client';

import { useState } from 'react';

export default function SkillGapPage() {
  const [currentRole, setCurrentRole] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [timeline, setTimeline] = useState('6 months');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!currentRole.trim() || !targetRole.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert career coach and skills analyst. Analyze the gap between two roles and generate a learning roadmap.

**Current Role:** ${currentRole}
**Target Role:** ${targetRole}
**Timeline:** ${timeline}

Generate:

## Skill Gap Analysis: ${currentRole} → ${targetRole}

### Current Role Profile
[Analyze what ${currentRole} typically entails — core responsibilities and transferable skills]

### Target Role Requirements
[Analyze what ${targetRole} requires — must-have skills, nice-to-have skills, experience level]

### Skill Gap Analysis

#### Skills You Already Have (Leverage These)
| Skill | Current Level | Relevance to Target |
|---|---|---|
| [skill] | [Level] | [How it transfers] |

#### Skills to Develop (Priority Order)
| Skill | Gap Size | Priority | Time to Develop |
|---|---|---|---|
| [skill] | [Large/Medium/Small] | [1-10] | [X months] |

#### Certifications or Credentials Needed
- [Certification 1]
- [Certification 2]

### Learning Roadmap

**Phase 1 (Weeks 1-4): Foundation**
- Skill focus: [Skill 1]
- Resources: [Free and paid options]
- Weekly time commitment: [X hours]
- Milestone: [What to achieve by end of phase]

**Phase 2 (Weeks 5-12): Skill Building**
- Skill focus: [Skills 2, 3]
- Resources: [Courses, projects, practice]
- Weekly time commitment: [X hours]
- Milestone: [What to achieve]

**Phase 3 (Weeks 13+): Portfolio & Job Search**
- Build portfolio projects
- Update resume and LinkedIn
- Network strategically
- Apply to target roles

### Recommended Resources by Skill
**For [Skill 1]:**
- Free: [Resource]
- Paid: [Resource]
- Practice: [Platform]

### Timeline Adjustment
${timeline} is [realistic/not realistic] for this transition. Here's how to maximize this timeframe:

Format everything in clean markdown. Be specific with resource names and time estimates.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">🎯</div>
          <h1 className="text-4xl font-bold text-indigo-400 mb-2">Skill Gap Analyzer</h1>
          <p className="text-gray-400">Identify skill gaps and generate a prioritized learning roadmap</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Current Role</label>
            <input
              type="text"
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              placeholder="e.g., Junior Software Developer, Marketing Coordinator"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Target Role</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g., Senior Data Scientist, Product Manager"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Timeline</label>
            <select
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500 transition"
            >
              <option value="3 months">3 months</option>
              <option value="6 months">6 months</option>
              <option value="12 months">12 months</option>
              <option value="18 months">18 months</option>
              <option value="24 months">24 months</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Analyzing Skill Gap...' : 'Analyze Skill Gap'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-400 mb-4">Skill Gap Analysis</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
