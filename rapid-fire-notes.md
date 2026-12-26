# Rapid-fire interview bank

Original practice questions. Candidate reports are anecdotal and team dependent.

## Memory & virtual memory

1. **What is RAM?**

   Volatile physical memory used for active code and data.

   Follow-up — Does virtual memory add physical RAM? No. It provides address spaces and mappings.

2. **What is a page?**

   A fixed-size unit of virtual memory mapped to a physical frame or another backing state.

   Follow-up — What is a frame? A physical memory unit corresponding to a page size.

3. **What is a page table?**

   A structure describing virtual-to-physical mappings and permissions.

   Follow-up — Is it always one flat array? No. Modern systems commonly use multilevel tables.

4. **What is a TLB?**

   A cache of address translations and associated permissions.

   Follow-up — Does a TLB miss imply a page fault? No. A page-table walk can find a valid mapping.

5. **What is a page fault?**

   An exception on an access requiring OS handling, such as a missing or disallowed mapping.

   Follow-up — Are all faults fatal? No. Demand paging and copy-on-write can be resolved.

6. **What is demand paging?**

   Populating a mapping when it is first accessed.

   Follow-up — What is a minor fault? One resolved without backing-store I/O.

7. **What is a major fault?**

   A fault requiring backing-store I/O in the usual Linux accounting.

   Follow-up — Can a page fault occur without disk access? Yes, for example on first touch of anonymous memory.

8. **What is copy-on-write?**

   Share pages until a write requires a private copy.

   Follow-up — Why is fork often cheap initially? Pages can be shared until modified.

9. **How many offset bits for 4 KiB pages?**

   12, because 4096 equals 2 to the power 12.

   Follow-up — How many virtual pages in 1 GiB? 262144 with 4 KiB pages.

10. **Split address 0x12345 with 4 KiB pages.**

   Virtual page number 0x12 and offset 0x345.

   Follow-up — If the frame is 0xAB, what is the physical address? 0xAB345, assuming the mapping is valid.

11. **What is an address space?**

   The virtual addresses and mappings available to a process.

   Follow-up — Do threads share it? Threads in one process normally share the address space.

12. **What is swapping?**

   Moving eligible memory contents to backing storage to reclaim RAM.

   Follow-up — Is all memory swappable? No. Some pinned and kernel memory cannot be swapped.

13. **What is mmap?**

   An interface to create virtual mappings, including files or anonymous memory.

   Follow-up — Does mmap immediately allocate all RAM? Often no; pages can be populated on demand.

14. **What is fragmentation?**

   Unused space that is hard to reuse due to allocation layout.

   Follow-up — Internal versus external? Internal waste is within allocations; external gaps separate free regions.

15. **What is a huge page?**

   A mapping larger than the base page size.

   Follow-up — What is the trade-off? Greater TLB reach, with allocation and fragmentation trade-offs.

## Caches & CPU architecture

1. **What is the memory hierarchy?**

   Registers, caches, DRAM and backing storage, generally increasing in capacity and latency.

   Follow-up — Is the TLB a data cache? No. It caches translations.

2. **What is a cache line?**

   The unit transferred and tracked by a cache, often 64 bytes on CPUs.

   Follow-up — How many aligned 4-byte integers fit in 64 bytes? 16.

3. **What is temporal locality?**

   Recently used data is likely to be reused soon.

   Follow-up — What is spatial locality? Nearby addresses are likely to be accessed soon.

4. **What is a cache hit?**

   The requested line is present at the relevant cache level.

   Follow-up — What is a miss? The level must obtain the line elsewhere.

5. **What is direct mapping?**

   Each memory line maps to one cache location.

   Follow-up — What is set associativity? A line maps to a set and may occupy one of several ways.

6. **What is a fully associative cache?**

   A line can occupy any cache entry.

   Follow-up — What is the cost? More complex tag lookup and replacement.

7. **What is false sharing?**

   Independent writes to data on one coherence line create invalidation traffic.

   Follow-up — How can you reduce it? Separate frequently written fields or aggregate per thread.

8. **What is cache coherence?**

   Coordination of cached copies of a memory location across cores.

   Follow-up — Does coherence define all ordering? No. Memory consistency is a separate issue.

9. **What is write-back?**

   A modified line can remain dirty in cache until written back.

   Follow-up — What is write-through? Writes propagate to the next level according to the cache policy.

10. **Why is row-major traversal often faster?**

   The inner loop accesses adjacent elements and reuses fetched lines.

   Follow-up — When might it differ? Layout, tiling and compiler optimizations can change results.

11. **What is a pipeline hazard?**

   A dependency or resource conflict that delays instruction progress.

   Follow-up — Name a data hazard. A consumer needs a result not yet available.

12. **What is branch prediction?**

   Predicting control flow to keep the pipeline busy.

   Follow-up — What does a misprediction cost? Speculative work is discarded and the pipeline redirects.

13. **What is NUMA?**

   Memory access cost depends on the CPU and memory node.

   Follow-up — How do you investigate? Measure local versus remote placement with fixed workload and affinity.

14. **Latency versus bandwidth?**

   Latency is time per operation; bandwidth is data per unit time.

   Follow-up — Can bandwidth be high with high latency? Yes, especially with many outstanding requests.

15. **What is a memory controller?**

   Hardware coordinating memory requests to DRAM.

   Follow-up — What affects throughput? Channels, access pattern, contention and timing.

## Processes, scheduling & I/O

1. **Process versus thread?**

   A process owns an address space and resources; threads share process resources and have separate execution state.

   Follow-up — What is per-thread? Registers, stack and scheduling state.

2. **What is a syscall?**

   A controlled entry into the kernel for an OS service.

   Follow-up — Does it always switch tasks? No. The same task can return directly.

3. **What is a context switch?**

   Saving one task state and restoring another.

   Follow-up — What can it cost? Scheduling, cache and translation disruption.

4. **What is a runnable task?**

   A task eligible for CPU execution.

   Follow-up — What is a blocked task? One waiting for an event or resource.

5. **What is preemption?**

   The scheduler can stop a running task to run another.

   Follow-up — Can it happen on one core? Yes.

6. **What is starvation?**

   A task repeatedly fails to obtain a resource.

   Follow-up — How is it different from deadlock? Other tasks can still progress.

7. **What is priority inversion?**

   A high-priority task waits for a resource held by a lower-priority task.

   Follow-up — What can help? Priority inheritance where supported.

8. **What is a file descriptor?**

   A per-process integer referencing an open file description.

   Follow-up — What does dup share? The underlying open file description, including offset.

9. **What is blocking I/O?**

   An operation may sleep until it can make progress.

   Follow-up — What is EAGAIN? A nonblocking operation cannot currently proceed.

10. **What does poll report?**

   Readiness of supported descriptors.

   Follow-up — Does readiness guarantee a full read? No. Handle partial transfers and races.

11. **What is IPC?**

   Communication between processes through mechanisms such as pipes, sockets or shared memory.

   Follow-up — Does shared memory synchronize itself? No.

12. **What is a system call versus a library call?**

   A library function may run entirely in user space or invoke syscalls.

   Follow-up — Is printf always one syscall? No. Buffering and implementation matter.

13. **What is a zombie process?**

   An exited child whose status has not yet been reaped.

   Follow-up — How is it reaped? A parent or designated reaper waits for it.

14. **What is fork?**

   Creating a child process with logically separate address space, commonly using copy-on-write.

   Follow-up — What does exec do? Replaces the current process image.

15. **What is a page cache?**

   Kernel caching of file data in memory.

   Follow-up — Does it guarantee durability? No. Persistence requires the relevant synchronization and storage guarantees.

16. **Why use a monotonic clock?**

   To measure elapsed time without wall-clock adjustments.

   Follow-up — Does sleep guarantee exact wake time? No. Scheduling can delay execution.

## Concurrency & synchronization

1. **What is a data race in C++?**

   Conflicting concurrent accesses to one memory location, at least one write, without required synchronization.

   Follow-up — What is the result? Undefined behavior.

2. **What is a race condition?**

   A result depends on timing or interleaving.

   Follow-up — Can it exist without a C++ data race? Yes, for example a logically incorrect sequence of atomic operations.

3. **What is a mutex?**

   A mutual exclusion lock that may block the waiting thread.

   Follow-up — What does it protect? An invariant or critical section.

4. **What is a spinlock?**

   A lock whose waiters typically spin in appropriate contexts.

   Follow-up — When avoid long spinning? When the holder may be delayed or sleep.

5. **What is a deadlock?**

   A set of tasks cannot progress because of cyclic dependencies.

   Follow-up — How reduce risk? Use a consistent lock order and avoid uncontrolled waits.

6. **What are the four Coffman conditions?**

   Mutual exclusion, hold and wait, no preemption of resources, and circular wait.

   Follow-up — Does lock ordering solve every deadlock? No. Other resource waits can form cycles.

7. **What is an atomic read-modify-write?**

   An indivisible operation such as fetch_add.

   Follow-up — Does it protect multiple fields? Only the operation itself.

8. **What does relaxed atomic ordering guarantee?**

   Atomicity and per-object modification order.

   Follow-up — Does it publish other data? No.

9. **What is release/acquire?**

   A matching release and observing acquire can establish happens-before.

   Follow-up — What must the acquire observe? The release or relevant release sequence.

10. **Does volatile make a counter thread-safe?**

   No. It does not provide atomicity or inter-thread ordering.

   Follow-up — What should you use? A suitable atomic or lock.

11. **What is a condition variable?**

   A wait mechanism used with a mutex and predicate.

   Follow-up — Why recheck the predicate? Wakeups can be spurious or another consumer may take the work.

12. **What is a missed wakeup?**

   A waiter misses a notification because state and waiting are not coordinated.

   Follow-up — How prevent it? Protect the predicate and wait with the associated mutex.

13. **What is a semaphore?**

   A counter controlling access to a limited number of permits.

   Follow-up — How does it differ from a mutex? A mutex has ownership semantics; a semaphore represents permits.

14. **What is lock contention?**

   Multiple tasks compete for a lock.

   Follow-up — How investigate? Measure hold time, wait time and access patterns.

15. **What is an ABA problem?**

   A value changes from A to B and back to A, hiding intervening changes from a comparison.

   Follow-up — Possible mitigation? Version tags or suitable reclamation protocols.

16. **What is a memory barrier?**

   An ordering primitive with a defined scope and contract.

   Follow-up — Does it fix a data race by itself? No. The full synchronization protocol must be correct.

## C & C++ fundamentals

1. **What does static mean at file scope in C?**

   Internal linkage for functions or objects.

   Follow-up — What about a local static? It has static storage duration.

2. **What does const mean?**

   The object cannot be modified through that const-qualified access.

   Follow-up — Can const int* be reassigned? Yes, the pointer can be reassigned.

3. **What is a const pointer?**

   A pointer that cannot be reassigned after initialization.

   Follow-up — Read int* const p. Constant pointer to int.

4. **What does volatile mean?**

   Accesses through volatile-qualified lvalues are observable according to language rules.

   Follow-up — Is it a lock? No.

5. **What is undefined behavior?**

   Behavior for which the language imposes no requirements.

   Follow-up — Examples? Signed overflow, invalid dereference and data races.

6. **What is a dangling pointer?**

   A pointer to storage whose object lifetime has ended.

   Follow-up — Does setting one alias null fix others? No.

7. **What is a memory leak?**

   Allocated storage becomes unreachable without being released.

   Follow-up — How detect it? Use ownership review and tools such as LeakSanitizer where supported.

8. **What is pointer arithmetic?**

   Adding one to a T pointer advances by sizeof(T) within the valid array range.

   Follow-up — Can you dereference one-past-end? No.

9. **What is sizeof?**

   The size of a type or object in bytes.

   Follow-up — Does sizeof a pointer give array length? No.

10. **malloc versus new?**

   malloc allocates raw storage; new also constructs objects and returns a typed pointer.

   Follow-up — How release them? Use free for malloc and delete or delete[] for matching new.

11. **What is RAII?**

   Resource ownership tied to object lifetime.

   Follow-up — Why useful? Destructors release resources on scope exit and unwinding.

12. **What is a unique_ptr?**

   A move-only owning smart pointer.

   Follow-up — Can you copy it? No. Transfer ownership with a move.

13. **What is a shallow copy?**

   Copying fields including pointer values without duplicating referenced resources.

   Follow-up — What can go wrong? Double release or unintended sharing.

14. **What is the rule of five?**

   Consider destructor, copy and move operations for resource-owning types.

   Follow-up — What is preferred when possible? The rule of zero using RAII members.

15. **What is object padding?**

   Unused bytes inserted to satisfy alignment requirements.

   Follow-up — Is struct layout portable as a wire format? No. Define explicit serialization.

16. **What is a virtual destructor for?**

   Safe deletion through a base pointer when the base is polymorphic.

   Follow-up — When is it needed? When objects may be deleted through that base interface.

## C code and bitwise traps

1. **What does 1u << 3 produce?**

   8, with bit 3 set.

   Follow-up — What if shift count equals width? Undefined behavior for the promoted left operand.

2. **How set a bit?**

   v 

   Follow-up — = 1u << bit, with a valid shift count. How clear it?

3. **How test a bit?**

   Check (v & mask) != 0.

   Follow-up — How toggle it? v ^= mask.

4. **How extract bits 7:4?**

   Use (v >> 4) & 0xFu on an unsigned value.

   Follow-up — How validate a field width? Check bounds and avoid shifting by the type width.

5. **What is endianness?**

   Byte order of multibyte values in memory.

   Follow-up — Does it change bit numbering in a register specification? Follow the specification; byte order and field numbering are distinct.

6. **What is integer promotion?**

   Small integer types often promote to int or unsigned int in expressions.

   Follow-up — Why care about masks? Promotions can change width and signedness.

7. **Why avoid signed overflow?**

   It is undefined behavior in C and C++.

   Follow-up — Does unsigned overflow wrap? Yes, modulo 2 to the width.

8. **Why can a <= length loop be wrong?**

   It may access one element past the end.

   Follow-up — What about zero length? A correct half-open loop performs no access.

9. **What does memcpy require?**

   Valid nonoverlapping source and destination ranges.

   Follow-up — What handles overlap? memmove.

10. **What is array decay?**

   In many expressions an array becomes a pointer to its first element.

   Follow-up — Where does it not decay? For example, as the operand of sizeof on an array.

11. **What is a function pointer?**

   A pointer to a function of a compatible type.

   Follow-up — Why use one in a driver? Callbacks and operation tables.

12. **What is a macro risk?**

   Text substitution can evaluate arguments multiple times.

   Follow-up — Alternative? A typed inline function where appropriate.

13. **What is a buffer overflow?**

   A write beyond the destination bounds.

   Follow-up — How guard a length addition? Check length <= capacity - offset after validating offset <= capacity.

14. **What is alignment?**

   A requirement or preference for addresses to be multiples of a boundary.

   Follow-up — Can padding change sizeof a struct? Yes.

15. **What is a use-after-free?**

   Accessing storage after its lifetime ends.

   Follow-up — How investigate? Use AddressSanitizer and trace ownership.

16. **Why is returning a local variable address unsafe?**

   Its automatic lifetime ends on return.

   Follow-up — What can you return instead? A value or a handle with a defined lifetime.

## Linux kernel & drivers

1. **What is kernel space?**

   Privileged execution and memory used by the OS kernel.

   Follow-up — What is user space? Restricted application execution.

2. **What is a character device?**

   A device interface commonly accessed through file operations.

   Follow-up — Which operations are common? open, read, write, ioctl and release.

3. **What is ioctl?**

   A device-specific control interface on a file descriptor.

   Follow-up — What must be validated? Command, sizes, flags, permissions and user data.

4. **What is probe?**

   A driver initialization callback for a matched device.

   Follow-up — What if initialization fails? Unwind acquired resources in reverse order.

5. **What is remove?**

   The device detachment path.

   Follow-up — Can open handles remain? Yes. Gate operations and preserve state until references drain.

6. **What is an interrupt?**

   A signal that causes the CPU to service an event.

   Follow-up — What is polling? Repeatedly checking device state.

7. **Can a hard IRQ handler sleep?**

   No.

   Follow-up — Where put sleepable work? A suitable threaded IRQ or workqueue.

8. **What is a threaded IRQ?**

   An interrupt handling arrangement with a thread for suitable work.

   Follow-up — What must the top half do? Identify and handle urgent source conditions as required.

9. **What is a workqueue?**

   A mechanism to defer work to worker context.

   Follow-up — Can every workqueue callback sleep? Normal worker context can, subject to locking and API constraints.

10. **What does copy_from_user do?**

   Copies user data into kernel memory and returns the number of bytes not copied.

   Follow-up — Can it fail? Yes. Check the return and validate contents.

11. **What is GFP_KERNEL?**

   A sleepable allocation flag combination commonly used in process context.

   Follow-up — Can it fail? Yes.

12. **What is GFP_ATOMIC?**

   An allocation mode for contexts that cannot sleep.

   Follow-up — Does it guarantee memory? No.

13. **kmalloc versus vmalloc?**

   kmalloc provides physically contiguous allocations within its constraints; vmalloc provides virtually contiguous space.

   Follow-up — Does either give a DMA address? No. Use the DMA API.

14. **What is a kernel module?**

   Loadable code extending the running kernel.

   Follow-up — Is the internal ABI stable? Linux does not promise a stable in-kernel module ABI.

15. **What is reference counting?**

   Tracking active owners to determine object lifetime.

   Follow-up — Does a reference protect mutable fields? No. Synchronization is separate.

16. **What must teardown handle?**

   New submissions, in-flight DMA, IRQs, workers and references.

   Follow-up — Does a timeout prove DMA stopped? No. Quiesce or reset safely before releasing memory.

## PCIe, MMIO & DMA

1. **What is PCIe?**

   A point-to-point interconnect carrying transactions between components.

   Follow-up — What is a root complex? The host-side connection to the PCIe hierarchy.

2. **What is a BAR?**

   A PCI configuration register describing a resource aperture.

   Follow-up — Is it directly a CPU pointer? No. Map the resource with platform APIs.

3. **What is MMIO?**

   Accessing device registers through a mapped address space.

   Follow-up — What Linux accessors are common? readl and writel for appropriate mappings.

4. **What is a posted write?**

   A write that can be buffered before reaching the target.

   Follow-up — Does a CPU fence prove device completion? No. Follow device-specific ordering and completion rules.

5. **What is DMA?**

   Device-initiated transfer to or from memory.

   Follow-up — Does the CPU still configure it? Usually yes, through descriptors and control registers.

6. **What is an IOMMU?**

   A translator and protection mechanism for device address spaces.

   Follow-up — Is a DMA address always physical? No.

7. **What is a streaming DMA mapping?**

   A mapping with explicit direction and ownership or synchronization rules.

   Follow-up — What after mapping? Check errors and follow the DMA API before CPU or device access.

8. **What is coherent DMA memory?**

   Memory with coherent CPU/device visibility under the API contract.

   Follow-up — Does it eliminate ordering barriers? No.

9. **What is a descriptor ring?**

   A bounded array of work or completion entries reused cyclically.

   Follow-up — What prevents overwrite? Correct head/tail ownership and synchronization.

10. **What is a doorbell?**

   A device notification that work is available.

   Follow-up — What must precede it? Descriptor publication according to the device protocol.

11. **What is MSI-X?**

   Message-signaled interrupts supporting multiple vectors.

   Follow-up — Why multiple vectors? Queues can be distributed across CPUs where supported.

12. **What is PCIe link width?**

   The number of active lanes, such as x16.

   Follow-up — Can it negotiate lower? Yes. Check the actual link state.

13. **What limits transfer throughput?**

   Link rate, protocol overhead, memory bandwidth and workload size.

   Follow-up — How measure it? Divide transferred bytes by synchronized elapsed time.

14. **What is pinning memory?**

   Keeping pages available for a defined use, often involving DMA.

   Follow-up — Is pinning free? No. It affects memory management and requires proper lifetime handling.

15. **What is an interrupt storm?**

   An excessive rate of interrupts consuming CPU time.

   Follow-up — How investigate? Check source acknowledgment, moderation and event rate.

16. **What is PCI enumeration?**

   Discovering functions and assigning or recording resources.

   Follow-up — What identifies a function? Its bus, device and function address.

## GPU & compute architecture

1. **What is a GPU suited for?**

   High-throughput parallel work with many independent operations.

   Follow-up — Is every task faster on a GPU? No. Serial work and transfer overhead can dominate.

2. **What is a CUDA grid?**

   The collection of blocks launched for a kernel.

   Follow-up — What is a block? A group of threads with block-level cooperation.

3. **What is a warp?**

   A group of 32 CUDA threads on NVIDIA GPUs.

   Follow-up — What is divergence? Lanes take different control-flow paths, potentially reducing efficiency.

4. **What is an SM?**

   A streaming multiprocessor executing scheduled GPU work.

   Follow-up — What limits resident blocks? Registers, shared memory and architectural limits.

5. **What is global memory?**

   Device memory accessible across the GPU execution context.

   Follow-up — Is it low latency? Generally higher latency than registers or shared memory.

6. **What is shared memory?**

   On-chip memory shared by threads in a block.

   Follow-up — What is a bank conflict? Multiple accesses contend for a bank under the architecture's rules.

7. **What is coalescing?**

   Combining suitable neighboring lane accesses into fewer memory transactions.

   Follow-up — What pattern helps? Adjacent lanes accessing adjacent aligned elements.

8. **What is occupancy?**

   The fraction of supported resident warps active on an SM.

   Follow-up — Does maximum occupancy guarantee speed? No.

9. **What is a CUDA stream?**

   An ordered sequence of operations submitted to a device.

   Follow-up — Do separate streams always overlap? No. Dependencies and hardware resources matter.

10. **Are kernel launches synchronous?**

   Ordinary CUDA launches are asynchronous with respect to the host.

   Follow-up — When check execution errors? At an appropriate synchronization boundary.

11. **Why guard the last block?**

   The grid can contain more threads than elements.

   Follow-up — What is the guard? Check the global index is less than n.

12. **What is unified virtual addressing?**

   A unified virtual address space convention for supported host/device allocations.

   Follow-up — Does it imply equal access speed? No.

13. **What is managed memory?**

   Memory managed for access by CPU and GPU under CUDA's migration rules.

   Follow-up — What can hurt performance? Page migration and access patterns.

14. **How time GPU work?**

   Use appropriate CUDA events or synchronization for the intended interval.

   Follow-up — What does CPU launch timing measure? Often submission overhead.

15. **What is arithmetic intensity?**

   Operations per byte transferred.

   Follow-up — Why useful? It helps reason about compute versus bandwidth limits.

16. **What does Compute Sanitizer help find?**

   Classes of device memory and synchronization errors depending on the tool.

   Follow-up — Does a clean run prove correctness? No.

## Validation & diagnostics

1. **What is a stress test?**

   A bounded workload designed to exercise a target under demanding conditions.

   Follow-up — Does high utilization prove correctness? No. Check an independent oracle.

2. **What is a test oracle?**

   A method to determine expected results.

   Follow-up — Why independent? Shared bugs can hide mismatches.

3. **What is a reproducible seed?**

   A recorded value initializing a deterministic generator.

   Follow-up — What else record? Generator version, input, device and software versions.

4. **What boundary sizes matter?**

   Zero, one, and values around page, vector, warp and block boundaries.

   Follow-up — Why 31, 32, 33? They exercise a 32-thread warp boundary.

5. **How test memory integrity?**

   Write known patterns, read back and compare with expected values.

   Follow-up — Name patterns. Zeros, ones, alternating bits and address-derived values.

6. **What is silent data corruption?**

   Incorrect data without a reported error.

   Follow-up — How detect it? Independent output checks and appropriate error counters.

7. **What is a false positive?**

   A test reports failure without a product defect.

   Follow-up — How reduce it? Validate the harness, thresholds and environment.

8. **What is a flaky test?**

   A test that inconsistently passes under similar conditions.

   Follow-up — What first? Capture seeds, timing, environment and first failure.

9. **What is a diagnostic preflight?**

   Checks for capability, ownership, limits and prerequisites.

   Follow-up — Unsupported versus pass? Report unsupported separately.

10. **What is a timeout?**

   A deadline exceeded without expected completion.

   Follow-up — Is it automatically a hardware failure? No. Check infrastructure, scheduling and device state.

11. **How handle a mismatch?**

   Record first offset, expected and actual values, seed and versions.

   Follow-up — What next? Replay and minimize the failing case.

12. **What is fault injection?**

   Deliberately introducing a controlled fault to test detection or recovery.

   Follow-up — Where run it? In an approved isolated test environment.

13. **What is a regression test?**

   A test protecting previously fixed behavior.

   Follow-up — What makes it useful? A minimal reproducible case with a clear oracle.

14. **What is a coverage matrix?**

   A map of features, configurations and test cases.

   Follow-up — How prioritize? Risk, boundaries and important interactions.

15. **What is a pre-beta driver extension?**

   An evolving interface used for early feature validation.

   Follow-up — How handle changes? Version it and check capabilities.

16. **What belongs in a bug handoff?**

   Expected and actual behavior, reproduction, versions, evidence and impact.

   Follow-up — What about hypotheses? Label them separately from observations.

## Debugging, builds & performance

1. **What is a backtrace?**

   A chain of active function frames.

   Follow-up — Why need symbols? To map addresses to functions and source.

2. **What does a debugger breakpoint do?**

   Stops execution at a specified condition or location.

   Follow-up — What is a watchpoint? Stops on access or change to a watched location, depending on support.

3. **What is a core dump?**

   A snapshot of process state on termination.

   Follow-up — What must match it? The binary and debug symbols.

4. **What does ASan detect?**

   Many out-of-bounds and use-after-free errors.

   Follow-up — Does it catch all bugs? No.

5. **What does TSan detect?**

   Many data races in instrumented programs.

   Follow-up — What is its limitation? It observes executed paths and adds overhead.

6. **What is a compiler versus linker error?**

   Compilation checks or translates source; linking resolves symbols and relocations.

   Follow-up — What is undefined reference? A required definition was not found.

7. **What is an object file?**

   Compiled code and data with symbols and relocations.

   Follow-up — What does nm inspect? Symbol information.

8. **What does optimization do to debugging?**

   Inlining and variable elimination can obscure source-level state.

   Follow-up — What helps? Keep matching debug information and inspect disassembly.

9. **What is git bisect?**

   A search for the first bad revision using good/bad tests.

   Follow-up — What if the test is flaky? Stabilize it or results can mislead.

10. **What is a profiler?**

   A tool measuring where time or resources go.

   Follow-up — What is sampling? Periodic observation of execution state.

11. **What is p99 latency?**

   The value at or below which roughly 99 percent of samples fall.

   Follow-up — Why report it? It exposes tail behavior.

12. **What is a baseline?**

   A reference measurement under recorded conditions.

   Follow-up — How compare fairly? Use equivalent inputs, repeated trials and correctness checks.

13. **What is a race reproducer?**

   A test that makes a timing issue observable.

   Follow-up — Can stress alone prove absence? No.

14. **What is a build ID?**

   An identifier for a particular binary build.

   Follow-up — Why record it? To match logs, symbols and artifacts.

15. **What is a performance bottleneck?**

   The resource or stage limiting the target metric.

   Follow-up — How verify it? Measure and change one factor at a time.

16. **What is a minimal reproducer?**

   The smallest reliable case showing the failure.

   Follow-up — Why useful? It narrows hypotheses and supports regression testing.

## Practical system scenarios

1. **A device stops completing requests. First check?**

   Trace submission, descriptor visibility, doorbell, device state and completion delivery.

   Follow-up — What evidence first? Request IDs, timestamps and first error.

2. **A driver crashes after close. Likely concern?**

   An in-flight callback or DMA using freed state.

   Follow-up — How investigate? Trace references and teardown ordering.

3. **A test passes at 32 elements but fails at 33. Why?**

   Suspect partial-block bounds or tail handling.

   Follow-up — How verify? Test 31, 32, 33 and inspect indices.

4. **A GPU test fails once in 10000 runs. Next step?**

   Preserve seed and versions, then build bounded replay and isolate timing.

   Follow-up — Could the harness be wrong? Yes. Verify the oracle independently.

5. **RAM usage rises after each run. Is it a leak?**

   Check live allocations, mappings, caching and retained references.

   Follow-up — What experiment? Repeat with fixed inputs and measure after cleanup.

6. **A device reads stale descriptors. What inspect?**

   Ownership transfer, DMA synchronization and ordering before notification.

   Follow-up — Will volatile fix it? No.

7. **A thread waits forever after notification. What inspect?**

   Predicate, mutex, shutdown and notification ordering.

   Follow-up — What capture? All thread stacks and queue state.

8. **A PCIe transfer is slow. What check?**

   Negotiated link speed and width, transfer size, topology and contention.

   Follow-up — How isolate? Compare fixed-size transfers with controlled placement.

9. **A process segfaults on first access. What inspect?**

   Address, permissions, mapping and object lifetime.

   Follow-up — Is every page fault a segfault? No.

10. **A diagnostic reports unsupported hardware. Pass?**

   No. Record unsupported with capability and revision.

   Follow-up — Why separate it? Coverage must remain accurate.

11. **A register has write-one-to-clear bits. Safe RMW?**

   A generic read-modify-write may clear unrelated events. Follow the specification.

   Follow-up — What alternative? Use the documented clear operation.

12. **A stress run overheats a lab device. Action?**

   Stop according to lab policy, preserve evidence and notify the owner.

   Follow-up — How prevent recurrence? Set approved limits and monitoring.

13. **Two builds differ in performance. What compare?**

   Same workload, flags, device state, warmup and repeated measurements.

   Follow-up — What report? Distribution and correctness.

14. **A firmware change breaks boot. How triage?**

   Identify the last successful stage, capture logs and compare a known-good build.

   Follow-up — What next? Test one change at a time with the firmware owner.

15. **How explain your RF experience?**

   Describe a real driver or build issue, evidence, your action and result.

   Follow-up — What if details are confidential? Use a sanitized example and disclose only permitted information.

16. **How design a diagnostic tool?**

   Define capabilities, bounded execution, independent checks, result schema and cleanup.

   Follow-up — What failures distinguish? Product failure, timeout, unsupported and infrastructure error.

## Memory & hardware calculations

1. **How many offset bits for 2 MiB pages?**

   21, since 2 MiB equals 2 to the power 21 bytes.

   Follow-up — For 4 KiB? 12.

2. **Split 0xABCDEF with 4 KiB pages.**

   VPN 0xABC and offset 0xDEF.

   Follow-up — Frame 0x123 maps it to? 0x123DEF.

3. **How many 4 KiB pages cover 8 GiB?**

   2097152, assuming binary units.

   Follow-up — Formula? 8 × 2^30 divided by 2^12.

4. **How large is a flat table for 32-bit VA, 4 KiB pages, 4-byte PTEs?**

   2^20 entries × 4 bytes = 4 MiB.

   Follow-up — Why multilevel? Avoid allocating all entries for sparse spaces.

5. **A 64 KiB cache has 64-byte lines. How many lines?**

   1024 lines.

   Follow-up — At 4 ways, how many sets? 256 sets.

6. **For 64-byte lines, how many line offset bits?**

   6 bits.

   Follow-up — For 256 sets, index bits? 8 bits in a simple power-of-two indexing model.

7. **A cache hit takes 2 ns, miss total 80 ns, hit rate 95%. Average?**

   0.95 × 2 + 0.05 × 80 = 5.9 ns.

   Follow-up — What assumption? The miss time is total access time, not an extra penalty.

8. **A 1 GiB transfer takes 0.25 s. Bandwidth?**

   4 GiB/s, about 4.29 GB/s.

   Follow-up — Why distinguish units? GiB is binary and GB is decimal.

9. **PCIe 4.0 x16 theoretical one-direction rate?**

   16 GT/s × 16 × 128/130 ÷ 8 ≈ 31.5 GB/s before protocol overhead.

   Follow-up — Is this measured throughput? No.

10. **A kernel has 257 items and 256 threads per block. Blocks?**

   2 blocks.

   Follow-up — Valid threads in second block? 1.

11. **A 1000-item batch takes 20 ms. Throughput?**

   50000 items/s.

   Follow-up — Is latency 20 microseconds per item? That is average time per item for throughput, not necessarily individual latency.

12. **A 4-byte array has stride 16 bytes. Lines for 16 elements?**

   With aligned start and 64-byte lines, four lines.

   Follow-up — Contiguous 16 elements? One aligned line.

13. **A 32-bit unsigned value is 0xF0. Shift right by 4?**

   0x0F.

   Follow-up — Mask low nibble? 0xF.

14. **A 32-bit mask for bits 7 through 4?**

   0xF0u.

   Follow-up — Why use unsigned? Defined bitwise and shift behavior.

15. **A buffer has capacity 100, offset 80 and length 30. Valid?**

   No. Length exceeds capacity minus offset, which is 20.

   Follow-up — Why subtract? Avoid overflow in offset + length.

16. **A test passes 999 of 1000 times. Failure rate?**

   0.1 percent observed.

   Follow-up — Does that prove the true rate? No. It is a sample estimate.

## C++ output and reasoning

1. **What does sizeof(int) guarantee?**

   Size in bytes, commonly 4, implementation dependent. The language guarantees a minimum range, not a specific byte count.

   Follow-up — Is a byte always 8 bits? C and C++ permit other CHAR_BIT values.

2. **int a[4]; inside its scope, sizeof(a)/sizeof(a[0])?**

   4.

   Follow-up — After passing a as an int* parameter? It no longer gives the array length.

3. **int x=5; int* p=&x; *p=9; x?**

   9.

   Follow-up — What is p? The address of x.

4. **const int* p points to x. Can p point elsewhere?**

   Yes, unless p itself is const.

   Follow-up — Can you write through p? No.

5. **int* const p points to x. Can p be reassigned?**

   No.

   Follow-up — Can *p change? Yes if x is writable.

6. **int a=1; int b=a++; a and b?**

   a is 2, b is 1.

   Follow-up — What does ++a yield? The incremented value.

7. **What is the value of 5/2 in C++ integer arithmetic?**

   2.

   Follow-up — For 5.0/2? 2.5.

8. **What is 1u << 5?**

   32 on implementations with at least 6 unsigned bits.

   Follow-up — Is 1 << 31 always safe? Check type width and language rules; use an appropriate unsigned type.

9. **Can i++ + i++ be relied upon in C++17?**

   No. The modifications are unsequenced for this expression.

   Follow-up — How fix? Separate operations into statements.

10. **What is the lifetime of a temporary bound to a local const reference?**

   It is commonly extended to the reference lifetime, with exceptions.

   Follow-up — Does returning a reference extend it indefinitely? No.

11. **What happens when a unique_ptr is moved?**

   The destination owns the object and the source becomes empty.

   Follow-up — Can both delete it? No.

12. **A base destructor is nonvirtual. Delete derived via base pointer?**

   Generally undefined behavior when dynamic and static types differ.

   Follow-up — Fix? Use an appropriate virtual destructor for polymorphic deletion.

13. **What does vector reallocation invalidate?**

   Pointers, references and iterators into the old storage.

   Follow-up — Does reserve change size? No.

14. **What does unordered_map rehash invalidate?**

   Iterators, while references and pointers to elements remain valid.

   Follow-up — Can insertion trigger rehash? Yes.

15. **What is the danger of printf format mismatch?**

   Undefined behavior for incompatible arguments.

   Follow-up — Print size_t in C? Use %zu.

16. **What is a noexcept promise?**

   An exception escaping the function triggers termination.

   Follow-up — Why useful for moves? Containers can use nonthrowing moves during reallocation.