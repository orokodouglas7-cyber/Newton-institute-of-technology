import React, { useState, useEffect } from 'react';
import { FaSearch, FaCalendar, FaUser, FaTags, FaArrowRight, FaShare, FaBookmark, FaEye, FaComment, FaFilter, FaClock } from 'react-icons/fa';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Blog categories aligned with program areas - Consistent with Alumni page structure
  const categories = [
    { 
      id: 'all', 
      name: 'All Articles', 
      count: blogPosts.length, 
      bgColor: 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]',
      icon: '📝'
    },
    { 
      id: 'tech', 
      name: 'Tech & ICT', 
      count: blogPosts.filter(post => post.category === 'tech').length, 
      bgColor: 'bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6]',
      icon: '💻'
    },
    { 
      id: 'career', 
      name: 'Career Growth', 
      count: blogPosts.filter(post => post.category === 'career').length, 
      bgColor: 'bg-gradient-to-r from-[#d4af37] to-[#ffed4e]',
      icon: '💼'
    },
    { 
      id: 'beauty', 
      name: 'Beauty & Wellness', 
      count: blogPosts.filter(post => post.category === 'beauty').length, 
      bgColor: 'bg-gradient-to-r from-[#dc3545] to-[#e83e8c]',
      icon: '💄'
    },
    { 
      id: 'success', 
      name: 'Success Stories', 
      count: blogPosts.filter(post => post.category === 'success').length, 
      bgColor: 'bg-gradient-to-r from-[#28a745] to-[#20c997]',
      icon: '⭐'
    },
    { 
      id: 'tips', 
      name: 'Study Tips', 
      count: blogPosts.filter(post => post.category === 'tips').length, 
      bgColor: 'bg-gradient-to-r from-[#fd7e14] to-[#ff922b]',
      icon: '🎓'
    }
  ];

  // Featured blog posts
  const featuredPosts = blogPosts.filter(post => post.featured).slice(0, 2);

  // Filter blog posts based on category and search
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getReadTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.split(' ').length;
    return Math.ceil(words / wordsPerMinute);
  };

  const BlogPostModal = ({ post, onClose }) => (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slideUp shadow-2xl border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-64 md:h-80 object-cover rounded-t-2xl"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg border border-gray-200"
          >
            ×
          </button>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <FaUser className="text-[#d4af37]" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCalendar className="text-[#d4af37]" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="text-[#d4af37]" />
              <span>{getReadTime(post.content)} min read</span>
            </div>
            <div className="flex items-center gap-2">
              <FaEye className="text-[#d4af37]" />
              <span>{post.views} views</span>
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-[#001f3f] mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 rounded-full text-sm font-medium border border-gray-200"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="prose max-w-none mb-8">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-gray-700 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border-t border-gray-200/50 pt-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 text-gray-600 hover:text-[#001f3f] transition-colors">
                  <FaShare className="text-sm" />
                  <span>Share</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-[#001f3f] transition-colors">
                  <FaBookmark className="text-sm" />
                  <span>Save</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-[#001f3f] transition-colors">
                  <FaComment className="text-sm" />
                  <span>Comment</span>
                </button>
              </div>
              <button 
                onClick={onClose}
                className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl border border-transparent"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header - Consistent with other pages */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
            <span className="text-2xl sm:text-3xl">📝</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] bg-clip-text text-transparent">
            Newton Insights & Blog
          </h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
            Expert insights, success stories, and career guidance from Newton Institute's community of professionals and graduates
          </p>
        </div>

        {/* Search Bar - Consistent styling */}
        <div className="max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles, topics, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-12 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-lg shadow-lg hover:shadow-xl border border-gray-200/50"
            />
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-2 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl border border-transparent">
              Search
            </button>
          </div>
        </div>

        {/* Featured Posts - Consistent card design */}
        {featuredPosts.length > 0 && (
          <section className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#001f3f] mb-6 sm:mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                <span className="text-lg">⭐</span>
              </div>
              Featured Stories
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {featuredPosts.map((post) => (
                <div 
                  key={post.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer hover:-translate-y-1"
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
                        categories.find(cat => cat.id === post.category)?.bgColor
                      } shadow-lg`}>
                        {categories.find(cat => cat.id === post.category)?.name}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <FaUser className="text-[#d4af37]" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCalendar className="text-[#d4af37]" />
                        <span>{formatDate(post.date)}</span>
                      </div>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-3 group-hover:text-[#0f3a6b] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed font-light">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium border border-gray-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <FaClock className="text-[#d4af37]" />
                          <span>{getReadTime(post.content)} min read</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaEye className="text-[#d4af37]" />
                          <span>{post.views} views</span>
                        </div>
                      </div>
                      <button className="flex items-center gap-2 text-[#001f3f] font-semibold group-hover:text-[#0f3a6b] transition-colors">
                        Read More
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Categories Filter - Consistent with Alumni page tabs */}
        <section className="mb-8 sm:mb-12">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 ${
                  activeCategory === category.id
                    ? `${category.bgColor} text-white shadow-xl -translate-y-0.5 border-transparent`
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg hover:shadow-xl border-gray-200'
                }`}
              >
                <span className="text-base sm:text-lg">{category.icon}</span>
                <span className="text-sm sm:text-base whitespace-nowrap">{category.name}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                  activeCategory === category.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Blog Posts Grid - Consistent card design */}
        <section className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#001f3f] flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center">
                <FaFilter className="text-white text-lg" />
              </div>
              Latest Articles
              <span className="text-lg text-gray-500 font-normal ml-2">
                ({filteredPosts.length} articles)
              </span>
            </h2>
          </div>

          {currentPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {currentPosts.map((post) => (
                <div 
                  key={post.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer hover:-translate-y-1"
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
                        categories.find(cat => cat.id === post.category)?.bgColor
                      } shadow-lg`}>
                        {categories.find(cat => cat.id === post.category)?.name}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <FaUser className="text-[#d4af37] text-xs" />
                        <span className="text-xs">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCalendar className="text-[#d4af37] text-xs" />
                        <span className="text-xs">{formatDate(post.date)}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#001f3f] mb-3 group-hover:text-[#0f3a6b] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed font-light line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.slice(0, 2).map((tag, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium border border-gray-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <FaClock className="text-[#d4af37]" />
                          <span>{getReadTime(post.content)} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaEye className="text-[#d4af37]" />
                          <span>{post.views}</span>
                        </div>
                      </div>
                      <button className="flex items-center gap-2 text-[#001f3f] font-semibold text-sm group-hover:text-[#0f3a6b] transition-colors">
                        Read More
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-600 mb-2">No articles found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl border border-transparent"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Pagination - Consistent styling */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl border border-gray-200"
              >
                Previous
              </button>
              
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index + 1}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-10 h-10 rounded-xl font-semibold transition-all border-2 ${
                    currentPage === index + 1
                      ? 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white shadow-xl border-transparent'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl border border-gray-200"
              >
                Next
              </button>
            </div>
          )}
        </section>

        {/* Newsletter Subscription - Consistent with other pages */}
        <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl shadow-xl p-8 sm:p-12 text-white hover:shadow-2xl transition-all duration-300 mb-12 sm:mb-16 border border-gray-200">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">📧</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Stay Updated with Newton Insights</h2>
            <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto leading-relaxed font-light">
              Get the latest articles, success stories, and career tips delivered directly to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all border border-gray-300"
              />
              <button className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#001f3f] px-6 py-3 rounded-xl font-bold hover:from-[#ffed4e] hover:to-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl border border-transparent">
                Subscribe
              </button>
            </div>
            <p className="text-gray-300 text-sm mt-4 font-light">
              No spam, unsubscribe at any time
            </p>
          </div>
        </section>

        {/* Popular Tags - Consistent styling */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#001f3f] mb-6 sm:mb-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-[#28a745] to-[#20c997] rounded-lg flex items-center justify-center">
              <FaTags className="text-white text-lg" />
            </div>
            Popular Topics
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              'Web Development', 'Cybersecurity', 'Data Science', 'Mobile Apps', 
              'Beauty Business', 'Career Advice', 'Interview Tips', 'Tech Trends',
              'Student Success', 'Online Learning', 'Programming', 'Digital Skills',
              'Entrepreneurship', 'Professional Growth', 'Industry Insights'
            ].map((tag, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(tag)}
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 hover:border-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-200"
              >
                #{tag}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Blog Post Modal */}
      {selectedPost && (
        <BlogPostModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

// Blog posts data - Consistent with program offerings
const blogPosts = [
  {
    id: 1,
    title: "From Zero to Full Stack Developer: A Newton Graduate's Journey",
    excerpt: "Discover how Sarah transformed her career from complete beginner to professional developer in just 8 months through Newton's intensive Full Stack program.",
    content: `When Sarah first walked into Newton Institute, she had never written a line of code. Like many aspiring tech professionals, she was intimidated by the complexity of programming and unsure if she had what it takes to succeed in the tech industry.

    Fast forward eight months, and Sarah is now a full-stack developer at a leading tech company, building scalable web applications using modern technologies like React, Node.js, and MongoDB.
    
    Her journey wasn't easy. The first few weeks were challenging as she grappled with JavaScript fundamentals and programming concepts. But with the support of Newton's experienced instructors and hands-on project-based approach, everything started to click.
    
    "The turning point for me was when we started working on real-world projects," Sarah recalls. "Building actual applications that solved real problems made the learning process exciting and meaningful."`,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29kaW5nJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    category: "tech",
    tags: ["web development", "coding", "career change", "full stack", "programming"],
    author: "Tech Innovations Team",
    date: "2024-03-15",
    views: 1247,
    featured: true
  },
  {
    id: 2,
    title: "Building a Successful Beauty Business: Lessons from Newton Graduates",
    excerpt: "Learn how Newton's beauty therapy graduates are launching successful spas, salons, and product lines across East Africa.",
    content: `The beauty and wellness industry in East Africa is experiencing unprecedented growth, and Newton Institute graduates are at the forefront of this exciting transformation. From boutique spas in Nairobi to successful product lines exported internationally, our alumni are redefining beauty entrepreneurship.

    Grace Akinyi, a 2019 Beauty Therapy graduate, started her journey with a small home-based salon. Today, she runs Natural Glow Skincare, a thriving business that exports organic beauty products to 12 countries across Africa and Europe.
    
    "Newton gave me more than just technical skills," Grace explains. "The business management modules taught me how to develop a brand, manage finances, and create marketing strategies that actually work."`,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNwYSUyMGJlYXV0eXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    category: "beauty",
    tags: ["beauty business", "entrepreneurship", "skincare", "spa management", "wellness"],
    author: "Beauty Excellence Team",
    date: "2024-03-10",
    views: 892,
    featured: true
  },
  {
    id: 3,
    title: "Cybersecurity Careers: Protecting Digital Assets in the Modern World",
    excerpt: "Explore the growing demand for cybersecurity professionals and how Newton's program prepares graduates for high-demand roles.",
    content: `In today's digital age, cybersecurity has become one of the most critical and rapidly growing fields in technology. With cyber threats evolving daily, organizations across all sectors are seeking skilled professionals to protect their digital assets and sensitive information.

    Newton Institute's Cybersecurity Program addresses this urgent need by providing comprehensive training in network security, ethical hacking, risk assessment, and incident response. Graduates leave the program equipped with the practical skills and theoretical knowledge needed to excel in various cybersecurity roles.`,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGN5YmVyc2VjdXJpdHl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    category: "tech",
    tags: ["cybersecurity", "ethical hacking", "network security", "career growth", "technology"],
    author: "Security Insights Team",
    date: "2024-03-08",
    views: 1563,
    featured: false
  },
  {
    id: 4,
    title: "From Heavy Equipment Training to Major Construction Projects",
    excerpt: "Follow James's journey from Newton's equipment operator program to managing large-scale infrastructure projects.",
    content: `The construction industry in East Africa is booming, and skilled heavy equipment operators are in high demand. James Omondi's story exemplifies how Newton's hands-on training can lead to rewarding careers in this vital sector.

    James enrolled in Newton's Heavy Equipment Operator Program with no prior experience in construction. Today, he operates complex machinery on major infrastructure projects, contributing to the region's development while building a stable, well-paying career.`,
    image: "https://images.unsplash.com/photo-1621259182978-8b2c5d2e0c9d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGhldnklMjBlcXVpcG1lbnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    category: "success",
    tags: ["construction", "heavy equipment", "career training", "infrastructure", "technical skills"],
    author: "Industry Insights Team",
    date: "2024-03-05",
    views: 734,
    featured: false
  },
  {
    id: 5,
    title: "Mastering Data Science: Turning Information into Insights",
    excerpt: "How Newton's Data Science program is creating the next generation of data professionals for African businesses.",
    content: `In the era of big data, organizations are increasingly relying on data-driven insights to make strategic decisions. Newton's Data Science & Analytics Program prepares students to meet this growing demand by teaching them to extract valuable insights from complex datasets.

    The program covers the entire data science pipeline, from data collection and cleaning to analysis, visualization, and interpretation. Students learn to use industry-standard tools and programming languages like Python, R, and SQL while working with real-world datasets.`,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRhdGElMjBzY2llbmNlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    category: "tech",
    tags: ["data science", "analytics", "python", "machine learning", "business intelligence"],
    author: "Data Insights Team",
    date: "2024-03-01",
    views: 987,
    featured: false
  },
  {
    id: 6,
    title: "Study Tips for Success: Maximizing Your Learning at Newton",
    excerpt: "Practical strategies to help students excel in their programs and make the most of their educational journey.",
    content: `Success in any educational program requires more than just attending classes. It demands effective study habits, time management, and learning strategies that maximize retention and understanding. At Newton Institute, we've observed that students who implement these proven techniques consistently achieve better results.`,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHN0dWR5aW5nJTIwc3R1ZGVudHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    category: "tips",
    tags: ["study tips", "learning strategies", "student success", "time management", "education"],
    author: "Academic Excellence Team",
    date: "2024-02-28",
    views: 1123,
    featured: false
  },
  {
    id: 7,
    title: "The Future of Mobile App Development in Africa",
    excerpt: "Exploring the growing mobile technology landscape and opportunities for African developers.",
    content: `Africa's mobile revolution is creating unprecedented opportunities for app developers. With smartphone adoption soaring and mobile internet becoming increasingly accessible, the continent represents one of the world's fastest-growing mobile markets.`,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vYmlsZSUyMGFwcHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    category: "tech",
    tags: ["mobile development", "react native", "flutter", "africa tech", "innovation"],
    author: "Mobile Tech Team",
    date: "2024-02-25",
    views: 845,
    featured: false
  },
  {
    id: 8,
    title: "Career Transition Success Stories: From Different Fields to Tech",
    excerpt: "Inspiring stories of professionals who successfully switched careers through Newton's programs.",
    content: `Career transitions can be daunting, but they're increasingly common in today's dynamic job market. At Newton Institute, we've helped countless professionals from diverse backgrounds successfully transition into technology careers.`,
    image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNhcmVlciUyMHRyYW5zaXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    category: "career",
    tags: ["career change", "professional growth", "skills development", "transition", "success stories"],
    author: "Career Development Team",
    date: "2024-02-20",
    views: 1567,
    featured: false
  }
];

export default BlogPage;