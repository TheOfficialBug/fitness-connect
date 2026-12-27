use super::{Answer, Context, Failure, Switchback, answer, principal};
use rmcp::{handler::server::wrapper::Parameters, schemars, tool, tool_router};
use serde::{Deserialize, Serialize};

const MAX_FOUND: usize = 6;

#[derive(Debug, Clone, Deserialize, Serialize)]
struct Entry {
    topic: String,
    #[serde(skip_serializing)]
    words: String,
    finding: String,
    strength: Strength,
    source: String,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Deserialize, Serialize)]
#[serde(rename_all = "lowercase")]
enum Strength {
    Strong,
    Moderate,
    Weak,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct Lookup {
    /// A few plain words, such as "alcohol hrv" or "long run injury". Leave out to list every topic
    #[serde(default)]
    query: String,
}

#[derive(Serialize)]
struct Found {
    findings: Vec<Entry>,
    /// Every topic, when nothing matched or nothing was asked
    #[serde(skip_serializing_if = "Vec::is_empty")]
    topics: Vec<String>,
}

fn library() -> Result<Vec<Entry>, Failure> {
    serde_json::from_str(include_str!("../evidence.json"))
        .map_err(|e| Failure::Caller(format!("The evidence list can't be read: {e}")))
}

/// Best matches first: words in the topic count double.
fn search(entries: &[Entry], query: &str) -> Vec<Entry> {
    let query = query.to_lowercase();
    let asked: Vec<&str> = query.split(|c: char| !c.is_alphanumeric()).filter(|w| w.len() > 2).collect();
    let mut scored: Vec<(usize, &Entry)> = entries
        .iter()
        .map(|e| {
            let (topic, words) = (e.topic.to_lowercase(), e.words.to_lowercase());
            (asked.iter().map(|w| 2 * usize::from(topic.contains(w)) + usize::from(words.contains(w))).sum(), e)
        })
        .filter(|(score, _)| *score > 0)
        .collect();
    scored.sort_by_key(|(score, _)| std::cmp::Reverse(*score));
    scored.into_iter().take(MAX_FOUND).map(|(_, e)| e.clone()).collect()
}

#[tool_router(router = evidence_tools, vis = "pub(super)")]
impl Switchback {
    /// What published research says about a training or health topic, with its strength and a link. Use it before
    /// explaining why a number matters or giving advice, and share the link. Findings describe groups, not this person.
    #[tool(annotations(title = "Look up evidence", read_only_hint = true, open_world_hint = false))]
    async fn look_up_evidence(&self, Parameters(q): Parameters<Lookup>, context: Context) -> Answer {
        answer(
            async {
                principal(&context)?;
                let entries = library()?;
                let findings = search(&entries, &q.query);
                let topics =
                    if findings.is_empty() { entries.into_iter().map(|e| e.topic).collect() } else { Vec::new() };
                Ok(Found { findings, topics })
            }
            .await,
        )
    }
}

#[cfg(test)]
#[allow(clippy::unwrap_used)]
mod tests {
    use super::*;

    #[test]
    fn every_finding_has_a_link() {
        let all = library().ok().unwrap();
        assert!(all.len() > 20);
        assert!(all.iter().all(|e| e.source.starts_with("https://") && !e.finding.is_empty()));
    }

    #[test]
    fn plain_words_find_the_right_topic() {
        let all = library().ok().unwrap();
        for (asked, topic) in [
            ("does alcohol hurt my HRV?", "Alcohol and overnight readings"),
            ("long run injury", "Long-run jumps and injury"),
            ("sleep stages accuracy", "How accurate watches are for sleep"),
        ] {
            assert_eq!(search(&all, asked)[0].topic, topic, "{asked}");
        }
        assert!(search(&all, "xyzzy").is_empty());
    }
}
