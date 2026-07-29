# Curriculum Lock Audit

The audit checks Missions 001–070 for implementation, app connection, English and Spanish catalog entries, objectives, and structural balance.

Missions 001–003 use the original conversation engine. Missions 004–070 use scenario or legacy mission implementations. The audit recognizes both valid architectures.

A stale TypeScript definition was repaired: the mission catalog previously allowed only the original A1 units even though the curriculum now reaches Advanced Conversations and B2.

Decision: lock the core curriculum for Alpha testing and move development to the product.
