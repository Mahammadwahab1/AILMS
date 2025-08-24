import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Clock, ExternalLink, Sparkles, BookOpen } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  summary: string;
  readTime: string;
  isRead: boolean;
  fullContent?: string;
  sources?: Array<{
    title: string;
    url: string;
    favicon?: string;
  }>;
}

interface ArticleViewerProps {
  article: Article;
  onClose?: () => void;
}

// Mock AI-generated content
const mockAIContent = {
  'a1': {
    aiSummary: `SQL (Structured Query Language) is the standard language for managing and manipulating relational databases. This comprehensive guide covers the fundamental concepts you need to understand before diving into complex queries.

**Key Concepts:**
• **Tables and Schema**: Databases organize data in tables (relations) with defined columns (attributes) and rows (tuples)
• **Primary Keys**: Unique identifiers that ensure each row can be distinctly referenced
• **Foreign Keys**: References to primary keys in other tables, enabling relationships between data
• **CRUD Operations**: Create, Read, Update, Delete - the four basic database operations

**Essential Commands:**
The SELECT statement is your primary tool for retrieving data. Combined with WHERE clauses, you can filter results precisely. JOIN operations allow you to combine data from multiple tables, while GROUP BY enables aggregation and analysis.

**Best Practices:**
Always use parameterized queries to prevent SQL injection, index frequently queried columns for performance, and design normalized schemas to reduce redundancy while maintaining data integrity.`,
    sources: [
      {
        title: 'W3Schools SQL Tutorial',
        url: 'https://www.w3schools.com/sql/',
        favicon: '🌐'
      },
      {
        title: 'PostgreSQL Documentation',
        url: 'https://www.postgresql.org/docs/',
        favicon: '🐘'
      },
      {
        title: 'SQL Performance Tuning Guide',
        url: 'https://use-the-index-luke.com/',
        favicon: '⚡'
      },
      {
        title: 'Database Design Fundamentals',
        url: 'https://www.lucidchart.com/pages/database-diagram/',
        favicon: '📊'
      }
    ]
  },
  'a2': {
    aiSummary: `Database design is the art and science of organizing data structures to support efficient storage, retrieval, and maintenance. This guide explores the fundamental principles that separate well-designed databases from problematic ones.

**Normalization Principles:**
• **First Normal Form (1NF)**: Eliminate repeating groups and ensure atomic values
• **Second Normal Form (2NF)**: Remove partial dependencies on composite keys
• **Third Normal Form (3NF)**: Eliminate transitive dependencies between non-key attributes

**Entity Relationship Modeling:**
Start with identifying entities (nouns), relationships (verbs), and attributes (descriptive properties). Use ERD diagrams to visualize how entities connect through one-to-one, one-to-many, or many-to-many relationships.

**Design Considerations:**
Balance normalization with performance needs. While normalization reduces redundancy, it can increase query complexity. Consider denormalization for read-heavy applications where query performance outweighs storage efficiency.

**Common Pitfalls:**
Avoid over-normalization that creates unnecessarily complex joins, under-normalization that leads to data inconsistency, and ignoring indexing strategies during the design phase.`,
    sources: [
      {
        title: 'Database Design Guide - Oracle',
        url: 'https://docs.oracle.com/database/121/DRDAA/toc.htm',
        favicon: '🔴'
      },
      {
        title: 'Entity Relationship Diagrams',
        url: 'https://www.lucidchart.com/pages/er-diagrams/',
        favicon: '📈'
      },
      {
        title: 'Normalization Rules Explained',
        url: 'https://www.studytonight.com/dbms/database-normalization.php',
        favicon: '📚'
      }
    ]
  },
  'a3': {
    aiSummary: `Writing effective SQL requires more than just knowing syntax—it demands understanding best practices that ensure your queries are maintainable, performant, and secure. This guide compiles essential practices from industry experts.

**Code Quality Standards:**
• **Consistent Formatting**: Use proper indentation, capitalize keywords, and maintain readable spacing
• **Meaningful Names**: Choose descriptive table and column names that clearly indicate their purpose
• **Comments**: Document complex logic and business rules within your queries

**Performance Optimization:**
Focus on proper indexing strategies—create indexes on frequently queried columns and foreign keys. Use EXPLAIN plans to understand query execution paths and identify bottlenecks.

**Security Considerations:**
Always use parameterized queries to prevent SQL injection attacks. Implement proper access controls and never embed credentials directly in your code.

**Maintainability Tips:**
Break complex queries into smaller, manageable CTEs (Common Table Expressions). Use views for frequently accessed data combinations and avoid deep nesting when possible.`,
    sources: [
      {
        title: 'SQL Style Guide',
        url: 'https://www.sqlstyle.guide/',
        favicon: '📝'
      },
      {
        title: 'Query Optimization Techniques',
        url: 'https://www.postgresql.org/docs/current/performance-tips.html',
        favicon: '⚡'
      },
      {
        title: 'SQL Security Best Practices',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
        favicon: '🔐'
      }
    ]
  },
  'a4': {
    aiSummary: `Learning SQL inevitably involves making mistakes, but understanding common pitfalls can accelerate your learning curve. This article examines frequent errors and provides strategies to avoid them.

**Logic Errors:**
• **NULL Handling**: Remember that NULL != NULL; use IS NULL or IS NOT NULL for comparisons
• **JOIN Confusion**: Understand the difference between INNER, LEFT, RIGHT, and FULL OUTER JOINs
• **Aggregation Mistakes**: Every non-aggregate column in SELECT must appear in GROUP BY clause

**Performance Pitfalls:**
Avoid SELECT * in production queries—it wastes bandwidth and can break applications when schema changes. Don't use functions on columns in WHERE clauses as this prevents index usage.

**Data Type Misunderstandings:**
String comparisons are case-sensitive in many databases. Date arithmetic varies significantly between database systems, so always check your platform's specific syntax.

**Debugging Strategies:**
Test queries incrementally, building complexity gradually. Use smaller datasets during development and always validate results against expected outcomes.`,
    sources: [
      {
        title: 'Common SQL Mistakes',
        url: 'https://www.toptal.com/sql/sql-mistakes',
        favicon: '⚠️'
      },
      {
        title: 'SQL Debugging Techniques',
        url: 'https://mode.com/sql-tutorial/sql-debugging/',
        favicon: '🔍'
      },
      {
        title: 'Database Performance Anti-patterns',
        url: 'https://use-the-index-luke.com/sql/where-clause',
        favicon: '❌'
      }
    ]
  },
  'a5': {
    aiSummary: `The database landscape offers two primary paradigms: SQL (relational) and NoSQL (non-relational) databases. Understanding when to use each is crucial for making informed architectural decisions.

**SQL Database Strengths:**
• **ACID Compliance**: Transactions ensure data consistency and reliability
• **Structured Data**: Perfect for data with clear relationships and fixed schemas
• **Complex Queries**: Rich querying capabilities with JOINs, aggregations, and analytical functions
• **Mature Ecosystem**: Extensive tooling, documentation, and developer expertise

**NoSQL Database Advantages:**
NoSQL excels with unstructured data, horizontal scaling requirements, and rapid development cycles. Document databases like MongoDB offer flexible schemas, while key-value stores provide exceptional performance for simple operations.

**Decision Factors:**
Choose SQL when you need strong consistency, complex relationships, or regulatory compliance. Opt for NoSQL when dealing with varying data structures, need massive scale, or prioritize development speed over strict consistency.

**Hybrid Approaches:**
Modern applications often use both paradigms—SQL for core business logic and NoSQL for caching, session storage, or content management.`,
    sources: [
      {
        title: 'SQL vs NoSQL Comparison',
        url: 'https://www.mongodb.com/nosql-explained/nosql-vs-sql',
        favicon: '⚖️'
      },
      {
        title: 'Database Selection Guide',
        url: 'https://db-engines.com/en/articles',
        favicon: '🎯'
      },
      {
        title: 'CAP Theorem Explained',
        url: 'https://www.ibm.com/cloud/learn/cap-theorem',
        favicon: '📐'
      }
    ]
  },
  'a6': {
    aiSummary: `Database normalization is the process of organizing data to minimize redundancy and improve data integrity. This systematic approach ensures your database remains efficient and maintainable as it grows.

**Normalization Forms:**
• **First Normal Form (1NF)**: Eliminates repeating groups and ensures each column contains atomic values
• **Second Normal Form (2NF)**: Removes partial dependencies on composite primary keys
• **Third Normal Form (3NF)**: Eliminates transitive dependencies between non-key attributes

**Practical Benefits:**
Normalized databases reduce storage requirements, prevent update anomalies, and maintain data consistency. When customer information changes, you update it in one place rather than multiple locations.

**Denormalization Considerations:**
While normalization is generally beneficial, read-heavy applications may benefit from strategic denormalization. Data warehouses and reporting systems often sacrifice some normalization for query performance.

**Implementation Strategy:**
Start with a fully normalized design, then selectively denormalize based on performance requirements. Use techniques like materialized views to maintain both normalized source data and denormalized query-optimized structures.`,
    sources: [
      {
        title: 'Database Normalization Guide',
        url: 'https://www.studytonight.com/dbms/database-normalization.php',
        favicon: '📚'
      },
      {
        title: 'Normalization vs Denormalization',
        url: 'https://www.geeksforgeeks.org/denormalization-in-databases/',
        favicon: '⚖️'
      },
      {
        title: 'Data Warehouse Design Patterns',
        url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/',
        favicon: '🏗️'
      }
    ]
  },
  'a7': {
    aiSummary: `SQL performance optimization transforms slow, resource-intensive queries into efficient operations that scale with your data. This comprehensive guide covers proven techniques used by database professionals.

**Index Optimization:**
• **Strategic Indexing**: Create indexes on frequently queried columns, foreign keys, and WHERE clause conditions
• **Composite Indexes**: Use multi-column indexes for queries filtering on multiple columns
• **Index Maintenance**: Regularly update statistics and rebuild fragmented indexes

**Query Structure Improvements:**
Avoid SELECT * statements in production code—specify only needed columns. Use EXISTS instead of IN with subqueries for better performance. Limit result sets with proper WHERE clauses and pagination.

**Join Optimization:**
Order JOINs from most selective to least selective. Use appropriate join types (INNER vs OUTER) based on your data requirements. Consider using derived tables or CTEs to break complex queries into manageable parts.

**Monitoring and Analysis:**
Use query execution plans to identify bottlenecks. Monitor slow query logs and set up alerts for performance degradation. Profile your database regularly to catch performance issues before they impact users.`,
    sources: [
      {
        title: 'SQL Performance Tuning',
        url: 'https://use-the-index-luke.com/',
        favicon: '⚡'
      },
      {
        title: 'Query Optimization Guide',
        url: 'https://www.postgresql.org/docs/current/performance-tips.html',
        favicon: '🚀'
      },
      {
        title: 'Database Monitoring Tools',
        url: 'https://www.percona.com/software/database-tools',
        favicon: '📊'
      },
      {
        title: 'Indexing Strategies',
        url: 'https://dev.mysql.com/doc/refman/8.0/en/optimization-indexes.html',
        favicon: '🎯'
      }
    ]
  }
};

export function ArticleViewer({ article, onClose }: ArticleViewerProps) {
  const [activeTab, setActiveTab] = useState<'summary' | 'sources'>('summary');
  const [showFullArticle, setShowFullArticle] = useState(false);

  const mockData = mockAIContent[article.id as keyof typeof mockAIContent] || {
    aiSummary: 'This article covers essential concepts in database management and SQL programming.',
    sources: []
  };

  if (showFullArticle) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold gradient-text">{article.title}</h1>
              <Button variant="outline" onClick={() => setShowFullArticle(false)}>
                Back to Summary
              </Button>
            </div>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-600 mb-8">
                This would be the full article content in a real implementation. 
                The article would be retrieved from your content management system 
                or external API based on the article ID.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">Full Article Implementation</h2>
                <p className="text-gray-700">
                  In the complete system, this would display the full article content 
                  with rich formatting, code blocks, images, and interactive elements.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-[880px] mx-auto"
    >
      <Card className="glass-card border border-[#E0E0E0] shadow-lg" style={{ height: '520px' }}>
        {/* Header Row */}
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold gradient-text">
              Article: {article.title}
            </h3>
            <Badge 
              className="bg-[#F0F4FF] text-blue-700 hover:bg-[#F0F4FF]/80 px-3 py-1 rounded-full"
              variant="secondary"
            >
              <Clock className="w-3 h-3 mr-1" />
              Read Time: {article.readTime}
            </Badge>
          </div>
        </CardHeader>

        {/* Tab Navigation */}
        <div className="px-6 pb-0">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('summary')}
              className={`px-4 py-2 text-sm font-medium relative transition-colors ${
                activeTab === 'summary'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Sparkles className="w-4 h-4 inline mr-2" />
              AI Summary
            </button>
            <button
              onClick={() => setActiveTab('sources')}
              className={`px-4 py-2 text-sm font-medium relative transition-colors ${
                activeTab === 'sources'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <ExternalLink className="w-4 h-4 inline mr-2" />
              Sources
            </button>
          </div>
        </div>

        {/* Content Area */}
        <CardContent className="px-6 pt-4 pb-4 flex-1">
          <ScrollArea className="h-[300px] pr-4">
            <AnimatePresence mode="wait">
              {activeTab === 'summary' && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    <h4 className="font-semibold text-gray-800">AI-Generated Summary</h4>
                  </div>
                  <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
                    {mockData.aiSummary.split('\n').map((paragraph, index) => {
                      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                        return (
                          <h5 key={index} className="font-semibold text-gray-800 mt-4 mb-2">
                            {paragraph.replace(/\*\*/g, '')}
                          </h5>
                        );
                      }
                      if (paragraph.startsWith('•')) {
                        return (
                          <div key={index} className="ml-4 mb-1 flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>{paragraph.substring(2)}</span>
                          </div>
                        );
                      }
                      if (paragraph.trim()) {
                        return (
                          <p key={index} className="mb-3">
                            {paragraph}
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>
                </motion.div>
              )}

              {activeTab === 'sources' && (
                <motion.div
                  key="sources"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="font-semibold text-gray-800 mb-4">Sources & Further Reading</h4>
                  <div className="space-y-3">
                    {mockData.sources.map((source, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                      >
                        <span className="text-lg">{source.favicon}</span>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                            {source.title}
                          </h5>
                          <p className="text-sm text-gray-500 truncate">{source.url}</p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </ScrollArea>
        </CardContent>

        {/* Footer Action */}
        <div className="px-6 pb-6">
          <Button
            variant="outline"
            onClick={() => setShowFullArticle(true)}
            className="w-full bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 text-indigo-700 hover:from-indigo-100 hover:to-purple-100"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Show Full Article
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}